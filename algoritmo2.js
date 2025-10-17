const logs = [
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: Date.now(), status: 401 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: Date.now(), status: 401 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: Date.now(), status: 401 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: Date.now(), status: 401 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: Date.now(), status: 401 },
  { ip: "192.168.1.2", endpoint: "/api/admin", timestamp: Date.now(), status: 200 },
];

const config = {
  max_requests_per_minute: 60,
  max_failed_logins: 5,
  suspicious_endpoints: ["/api/login", "/api/admin"],
  time_window: 300000, // 5 minutos
};

console.log(detectarActividadSospechosa(logs, config));
