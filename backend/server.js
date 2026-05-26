const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const port = Number(process.env.PORT || 3001);
const host = process.env.HOST || "0.0.0.0";
const backendRoot = __dirname;
const frontendRoot = path.join(__dirname, "..", "frontend");
const meetsFile = path.join(backendRoot, "data", "meets.json");
let meetCache = null;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  response.end(JSON.stringify(data));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) request.destroy();
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function readMeets() {
  if (meetCache) return meetCache;
  try {
    meetCache = JSON.parse(fs.readFileSync(meetsFile, "utf8"));
    return meetCache;
  } catch (_error) {
    meetCache = [];
    return meetCache;
  }
}

function saveMeets(meets) {
  meetCache = meets;
  fs.writeFileSync(meetsFile, JSON.stringify(meets, null, 2));
}

function getRequestOrigin(request) {
  const proto = request.headers["x-forwarded-proto"] || "http";
  const hostHeader = request.headers.host || `localhost:${port}`;
  return `${proto}://${hostHeader}`;
}

function getNetworkOrigins() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((item) => item && item.family === "IPv4" && !item.internal)
    .map((item) => `http://${item.address}:${port}`);
}

function getShareOrigin(request) {
  return getNetworkOrigins()[0] || getRequestOrigin(request);
}

function createMeet(data, request) {
  const id = `meet-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const roomName = `mentor-connect-live-${id}`;
  const availableAt = data.availableAt || new Date().toISOString();
  const appOrigin = getRequestOrigin(request);
  const shareOrigin = getShareOrigin(request);
  return {
    id,
    roomName,
    teacherId: data.teacherId || "",
    teacherName: data.teacherName || "Teacher",
    subject: data.subject || "Academic Guidance",
    title: data.title || "Live class",
    status: "available",
    joinRequests: [],
    ratings: [],
    availableAt,
    createdAt: new Date().toISOString(),
    joinUrl: `${appOrigin}/video-call.html?room=${roomName}`,
    joinLanUrl: `${shareOrigin}/video-call.html?room=${roomName}`,
    studentUrl: `${appOrigin}/student-board.html?meet=${id}`,
    studentLanUrl: `${shareOrigin}/student-board.html?meet=${id}`,
    externalUrl: `https://meet.jit.si/${roomName}`
  };
}

function withAppJoinUrl(meet, request) {
  if (!meet) return meet;
  const roomName = meet.roomName || meet.id;
  const appOrigin = getRequestOrigin(request);
  const shareOrigin = getShareOrigin(request);
  return {
    ...meet,
    joinUrl: `${appOrigin}/video-call.html?room=${encodeURIComponent(roomName)}`,
    joinLanUrl: `${shareOrigin}/video-call.html?room=${encodeURIComponent(roomName)}`,
    studentUrl: `${appOrigin}/student-board.html?meet=${encodeURIComponent(meet.id)}`,
    studentLanUrl: `${shareOrigin}/student-board.html?meet=${encodeURIComponent(meet.id)}`
  };
}

function findMeetById(meets, meetId) {
  return meets.find((item) => item.id === meetId);
}

async function handleApi(request, response, urlPath) {
  if (request.method === "OPTIONS") {
    sendJson(response, 204, {});
    return true;
  }

  if (urlPath === "/api/health" && request.method === "GET") {
    sendJson(response, 200, {
      status: "ok",
      service: "mentorconnected-role-separated",
      appOrigin: getRequestOrigin(request),
      shareOrigin: getShareOrigin(request),
      studentLoginUrl: `${getShareOrigin(request)}/student-login.html`,
      mentorLoginUrl: `${getRequestOrigin(request)}/mentor-login.html`
    });
    return true;
  }

  if (urlPath === "/api/meets" && request.method === "GET") {
    sendJson(response, 200, readMeets()
      .filter((meet) => meet.status === "available")
      .map((meet) => withAppJoinUrl(meet, request)));
    return true;
  }

  const roomMatch = urlPath.match(/^\/api\/meets\/room\/([^/]+)$/);
  if (roomMatch && request.method === "GET") {
    const roomName = decodeURIComponent(roomMatch[1]);
    const meet = readMeets().find((item) => item.roomName === roomName);
    if (!meet) {
      sendJson(response, 404, { error: "Meet not found" });
      return true;
    }
    sendJson(response, 200, withAppJoinUrl(meet, request));
    return true;
  }

  if (urlPath === "/api/meets" && request.method === "POST") {
    try {
      const data = await readJsonBody(request);
      const meet = createMeet(data, request);
      const meets = readMeets();
      meets.unshift(meet);
      saveMeets(meets);
      sendJson(response, 201, meet);
    } catch (_error) {
      sendJson(response, 400, { error: "Invalid meet data" });
    }
    return true;
  }

  const requestMatch = urlPath.match(/^\/api\/meets\/([^/]+)\/requests$/);
  if (requestMatch && request.method === "POST") {
    try {
      const data = await readJsonBody(request);
      const meets = readMeets();
      const meet = findMeetById(meets, requestMatch[1]);
      if (!meet) {
        sendJson(response, 404, { error: "Meet not found" });
        return true;
      }

      meet.joinRequests = meet.joinRequests || [];
      const studentEmail = String(data.studentEmail || "").toLowerCase();
      const studentId = String(data.studentId || studentEmail || `guest-${Date.now()}`);
      let joinRequest = meet.joinRequests.find((item) => (
        (studentEmail && String(item.studentEmail || "").toLowerCase() === studentEmail) ||
        item.studentId === studentId
      ));

      if (!joinRequest) {
        joinRequest = {
          id: `request-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          studentId,
          studentEmail,
          studentName: data.studentName || "Student",
          status: "pending",
          requestedAt: new Date().toISOString()
        };
        meet.joinRequests.unshift(joinRequest);
      } else if (joinRequest.status !== "approved") {
        joinRequest.status = "pending";
        joinRequest.studentName = data.studentName || joinRequest.studentName || "Student";
        joinRequest.requestedAt = new Date().toISOString();
      }

      saveMeets(meets);
      sendJson(response, 201, { meet: withAppJoinUrl(meet, request), request: joinRequest });
    } catch (_error) {
      sendJson(response, 400, { error: "Invalid request data" });
    }
    return true;
  }

  const ratingMatch = urlPath.match(/^\/api\/meets\/room\/([^/]+)\/rating$/);
  if (ratingMatch && request.method === "POST") {
    try {
      const data = await readJsonBody(request);
      const roomName = decodeURIComponent(ratingMatch[1]);
      const meets = readMeets();
      const meet = meets.find((item) => item.roomName === roomName);
      if (!meet) {
        sendJson(response, 404, { error: "Meet not found" });
        return true;
      }

      const score = Math.max(1, Math.min(5, Number(data.score || 0)));
      if (!score) {
        sendJson(response, 400, { error: "Rating score is required" });
        return true;
      }

      meet.ratings = meet.ratings || [];
      const studentEmail = String(data.studentEmail || "").toLowerCase();
      const studentId = String(data.studentId || studentEmail || `guest-${Date.now()}`);
      let rating = meet.ratings.find((item) => (
        (studentEmail && String(item.studentEmail || "").toLowerCase() === studentEmail) ||
        item.studentId === studentId
      ));

      if (!rating) {
        rating = {
          id: `rating-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          studentId,
          studentEmail,
          studentName: data.studentName || "Student"
        };
        meet.ratings.unshift(rating);
      }

      rating.score = score;
      rating.feedback = data.feedback || "";
      rating.badge = score >= 4.5 ? "Outstanding Mentor" : score >= 4 ? "Student Favorite" : score >= 3 ? "Helpful Guide" : "Needs Improvement";
      rating.submittedAt = new Date().toISOString();
      meet.lastRatingAt = rating.submittedAt;
      saveMeets(meets);
      sendJson(response, 200, { meet: withAppJoinUrl(meet, request), rating });
    } catch (_error) {
      sendJson(response, 400, { error: "Invalid rating data" });
    }
    return true;
  }

  const approveMatch = urlPath.match(/^\/api\/meets\/([^/]+)\/requests\/([^/]+)\/approve$/);
  if (approveMatch && request.method === "POST") {
    const meets = readMeets();
    const meet = findMeetById(meets, approveMatch[1]);
    if (!meet) {
      sendJson(response, 404, { error: "Meet not found" });
      return true;
    }

    const joinRequest = (meet.joinRequests || []).find((item) => item.id === approveMatch[2]);
    if (!joinRequest) {
      sendJson(response, 404, { error: "Join request not found" });
      return true;
    }

    joinRequest.status = "approved";
    joinRequest.approvedAt = new Date().toISOString();
    saveMeets(meets);
    sendJson(response, 200, { meet: withAppJoinUrl(meet, request), request: joinRequest });
    return true;
  }

  const endMatch = urlPath.match(/^\/api\/meets\/([^/]+)\/end$/);
  if (endMatch && request.method === "POST") {
    const meets = readMeets();
    const meet = meets.find((item) => item.id === endMatch[1]);
    if (!meet) {
      sendJson(response, 404, { error: "Meet not found" });
      return true;
    }
    meet.status = "ended";
    meet.endedAt = new Date().toISOString();
    saveMeets(meets);
    sendJson(response, 200, meet);
    return true;
  }

  return false;
}

function serveFile(response, urlPath) {
  const cleanPath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(frontendRoot, safePath);

  if (!filePath.startsWith(frontendRoot)) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    response.writeHead(200, { "Content-Type": types[path.extname(filePath)] || "application/octet-stream" });
    response.end(data);
  });
}

http
  .createServer(async (request, response) => {
    const urlPath = decodeURIComponent(request.url.split("?")[0]);
    if (await handleApi(request, response, urlPath)) return;
    serveFile(response, urlPath);
  })
  .listen(port, host, () => {
    const urls = getNetworkOrigins();

    console.log(`Mentor Connect main app running locally at http://localhost:${port}`);
    if (urls.length) {
      console.log("Open from other laptops on the same WiFi using:");
      urls.forEach((url) => console.log(`  ${url}`));
    }
  });
