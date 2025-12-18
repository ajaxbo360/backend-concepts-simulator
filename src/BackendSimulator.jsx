import React, { useState, useEffect } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Server,
  Database,
  Globe,
  MessageSquare,
  Shield,
  Zap,
  Network,
  Webhook,
  Box,
  ExternalLink,
  BookOpen,
  Lightbulb,
} from "lucide-react";

const BackendSimulator = () => {
  const [activeDemo, setActiveDemo] = useState("rate-limiting");
  const [isRunning, setIsRunning] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);

  const [requestCount, setRequestCount] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [angryUser, setAngryUser] = useState(false);

  const [servers, setServers] = useState([
    { id: 1, load: 0, active: true, emoji: "😊" },
    { id: 2, load: 0, active: true, emoji: "😊" },
    { id: 3, load: 0, active: true, emoji: "😊" },
  ]);
  const [incomingRequest, setIncomingRequest] = useState(null);

  const [cache, setCache] = useState({ hits: 0, misses: 0 });
  const [lastRequest, setLastRequest] = useState(null);

  const [cdnRequests, setCdnRequests] = useState([]);
  const [userLocation, setUserLocation] = useState("Morocco");
  const [travelAnimation, setTravelAnimation] = useState(false);

  const [services, setServices] = useState([
    { name: "Auth", status: "running", requests: 0, icon: "🔐" },
    { name: "Payment", status: "running", requests: 0, icon: "💰" },
    { name: "Inventory", status: "running", requests: 0, icon: "📦" },
    { name: "Shipping", status: "running", requests: 0, icon: "🚚" },
  ]);
  const [currentService, setCurrentService] = useState(null);

  const [gatewayRequests, setGatewayRequests] = useState([]);
  const [gatewayAnimation, setGatewayAnimation] = useState(false);

  const [webhooks, setWebhooks] = useState([]);
  const [webhookAnimation, setWebhookAnimation] = useState(false);

  const [shards, setShards] = useState([
    { id: 1, data: ["Alice", "Bob", "Charlie"], queries: 0, emoji: "📚" },
    { id: 2, data: ["Nancy", "Oscar", "Zara"], queries: 0, emoji: "📖" },
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  const [proxyRequests, setProxyRequests] = useState([]);
  const [proxyAnimation, setProxyAnimation] = useState(false);

  const [messages, setMessages] = useState([]);
  const [queueAnimation, setQueueAnimation] = useState(false);

  const resetDemo = () => {
    setIsRunning(false);
    setRequestCount(0);
    setBlocked(false);
    setAngryUser(false);
    setServers(servers.map((s) => ({ ...s, load: 0, emoji: "😊" })));
    setCache({ hits: 0, misses: 0 });
    setLastRequest(null);
    setCdnRequests([]);
    setServices(
      services.map((s) => ({ ...s, requests: 0, status: "running" }))
    );
    setGatewayRequests([]);
    setWebhooks([]);
    setShards(shards.map((s) => ({ ...s, queries: 0 })));
    setProxyRequests([]);
    setMessages([]);
    setIncomingRequest(null);
    setCurrentService(null);
    setSearchQuery("");
  };

  const simulateRateLimiting = () => {
    if (requestCount < 10) {
      setRequestCount((prev) => prev + 1);
      if (requestCount >= 4) {
        setBlocked(true);
        setAngryUser(true);
        setTimeout(() => {
          setBlocked(false);
          setAngryUser(false);
        }, 2000);
      }
    }
  };

  const simulateLoadBalancing = () => {
    setIncomingRequest(true);
    setTimeout(() => setIncomingRequest(false), 500);

    setServers((prevServers) => {
      const availableServers = prevServers.filter((s) => s.load < 100);
      if (availableServers.length === 0) return prevServers;

      const randomServer =
        availableServers[Math.floor(Math.random() * availableServers.length)];
      return prevServers.map((s) => {
        const newLoad =
          s.id === randomServer.id
            ? Math.min(100, s.load + 20)
            : Math.max(0, s.load - 5);

        let emoji = "😊";
        if (newLoad > 80) emoji = "😰";
        else if (newLoad > 50) emoji = "😅";

        return { ...s, load: newLoad, emoji };
      });
    });
  };

  const simulateCaching = () => {
    const isHit = Math.random() > 0.4;
    setLastRequest(isHit ? "cache" : "database");
    setCache((prev) => ({
      hits: prev.hits + (isHit ? 1 : 0),
      misses: prev.misses + (isHit ? 0 : 1),
    }));
    setTimeout(() => setLastRequest(null), 1000);
  };

  const simulateCDN = () => {
    setTravelAnimation(true);
    const nearLocation = "Europe";
    const farLocation = "US East";
    const chosen = Math.random() > 0.7 ? farLocation : nearLocation;

    setTimeout(() => {
      setCdnRequests((prev) => [
        ...prev.slice(-4),
        {
          id: Date.now(),
          from: userLocation,
          server: chosen,
          latency: chosen === nearLocation ? "20ms" : "150ms",
          emoji: chosen === nearLocation ? "⚡" : "🐌",
        },
      ]);
      setTravelAnimation(false);
    }, 800);
  };

  const simulateMicroservices = () => {
    const randomService = services[Math.floor(Math.random() * services.length)];
    setCurrentService(randomService.name);
    setServices((prev) =>
      prev.map((s) =>
        s.name === randomService.name ? { ...s, requests: s.requests + 1 } : s
      )
    );
    setTimeout(() => setCurrentService(null), 800);
  };

  const simulateAPIGateway = () => {
    setGatewayAnimation(true);
    const routes = ["Auth", "Payment", "Inventory", "Shipping"];
    const route = routes[Math.floor(Math.random() * routes.length)];

    setTimeout(() => {
      setGatewayRequests((prev) => [
        ...prev.slice(-3),
        {
          id: Date.now(),
          route: route,
          status: "routed",
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
      setGatewayAnimation(false);
    }, 600);
  };

  const simulateWebhook = () => {
    setWebhookAnimation(true);
    const events = [
      { text: "Payment received", emoji: "💳" },
      { text: "Order shipped", emoji: "📦" },
      { text: "User registered", emoji: "👤" },
      { text: "File uploaded", emoji: "📄" },
    ];
    const event = events[Math.floor(Math.random() * events.length)];

    setTimeout(() => {
      setWebhooks((prev) => [
        ...prev.slice(-4),
        {
          id: Date.now(),
          event: event.text,
          emoji: event.emoji,
          status: "sent",
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
      setWebhookAnimation(false);
    }, 700);
  };

  const simulateSharding = () => {
    const users = ["Alice", "Bob", "Charlie", "Nancy", "Oscar", "Zara"];
    const searchUser = users[Math.floor(Math.random() * users.length)];
    setSearchQuery(searchUser);

    const targetShard = searchUser.toLowerCase() < "n" ? shards[0] : shards[1];
    setShards((prev) =>
      prev.map((s) =>
        s.id === targetShard.id ? { ...s, queries: s.queries + 1 } : s
      )
    );

    setTimeout(() => setSearchQuery(""), 2000);
  };

  const simulateProxy = () => {
    setProxyAnimation(true);
    const realIP = `192.168.1.${Math.floor(Math.random() * 255)}`;
    const proxyIP = `10.0.0.${Math.floor(Math.random() * 255)}`;

    setTimeout(() => {
      setProxyRequests((prev) => [
        ...prev.slice(-3),
        {
          id: Date.now(),
          from: realIP,
          via: proxyIP,
          to: "website.com",
          status: "anonymous",
        },
      ]);
      setProxyAnimation(false);
    }, 800);
  };

  const simulateMessageQueue = () => {
    setQueueAnimation(true);
    const newMessage = `Task ${messages.length + 1}`;
    setMessages((prev) => [
      ...prev.slice(-5),
      { id: Date.now(), text: newMessage, status: "queued" },
    ]);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.text === newMessage ? { ...m, status: "processing" } : m
        )
      );
    }, 1000);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.text === newMessage ? { ...m, status: "completed" } : m
        )
      );
      setQueueAnimation(false);
    }, 2000);
  };

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        switch (activeDemo) {
          case "rate-limiting":
            simulateRateLimiting();
            break;
          case "load-balancing":
            simulateLoadBalancing();
            break;
          case "caching":
            simulateCaching();
            break;
          case "cdn":
            simulateCDN();
            break;
          case "microservices":
            simulateMicroservices();
            break;
          case "api-gateway":
            simulateAPIGateway();
            break;
          case "webhook":
            simulateWebhook();
            break;
          case "sharding":
            simulateSharding();
            break;
          case "proxy":
            simulateProxy();
            break;
          case "message-queue":
            simulateMessageQueue();
            break;
        }
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isRunning, activeDemo, requestCount, messages.length, services]);

  const conceptInfo = {
    "rate-limiting": {
      title: "Rate Limiting",
      description: "Controls how many requests you can make in a time period",
      analogy:
        "🎢 Like a theme park limiting how many times you can ride per hour",
      realWorld: "Twitter limits you to 300 tweets per 3 hours to prevent spam",
      whyImportant:
        "Prevents abuse, protects servers from crashes, and controls costs",
      resources: [
        {
          name: "Rate Limiting Guide",
          url: "https://www.cloudflare.com/learning/bots/what-is-rate-limiting/",
        },
        {
          name: "API Rate Limiting",
          url: "https://nordicapis.com/everything-you-need-to-know-about-api-rate-limiting/",
        },
      ],
    },
    "load-balancing": {
      title: "Load Balancing",
      description: "Distributes traffic across multiple servers",
      analogy:
        "🛒 Like opening more checkout counters when the store gets busy",
      realWorld:
        "Netflix uses load balancers to handle millions of simultaneous viewers",
      whyImportant:
        "Prevents server crashes, improves speed, and enables scaling",
      resources: [
        {
          name: "Load Balancing Explained",
          url: "https://www.nginx.com/resources/glossary/load-balancing/",
        },
        {
          name: "AWS Load Balancing",
          url: "https://aws.amazon.com/what-is/load-balancing/",
        },
      ],
    },
    caching: {
      title: "Caching",
      description: "Stores frequently used data for faster access",
      analogy:
        "☕ Like keeping your coffee maker on the counter instead of in the attic",
      realWorld: "Facebook caches your profile picture so it loads instantly",
      whyImportant:
        "Dramatically improves speed (up to 20x faster) and reduces database load",
      resources: [
        { name: "Caching Strategies", url: "https://aws.amazon.com/caching/" },
        {
          name: "Redis Caching",
          url: "https://redis.io/docs/manual/client-side-caching/",
        },
      ],
    },
    cdn: {
      title: "CDN (Content Delivery Network)",
      description: "Delivers content from servers closest to users",
      analogy:
        "📚 Like having library branches in every city instead of one central library",
      realWorld:
        "YouTube serves videos from nearby servers, not California data centers",
      whyImportant:
        "Reduces latency, improves load times, and handles traffic spikes",
      resources: [
        {
          name: "How CDNs Work",
          url: "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/",
        },
        {
          name: "CDN Benefits",
          url: "https://www.akamai.com/our-thinking/cdn/what-is-a-cdn",
        },
      ],
    },
    microservices: {
      title: "Microservices",
      description: "Breaks apps into small independent services",
      analogy:
        "🍕 Like separate chefs for pizza, pasta, and desserts instead of one chef doing everything",
      realWorld:
        "Netflix has separate services for recommendations, streaming, billing, etc.",
      whyImportant:
        "Easier to update, scale independently, and teams work in parallel",
      resources: [
        { name: "Microservices Guide", url: "https://microservices.io/" },
        {
          name: "AWS Microservices",
          url: "https://aws.amazon.com/microservices/",
        },
      ],
    },
    "api-gateway": {
      title: "API Gateway",
      description: "Single entry point that routes all requests",
      analogy:
        "🏨 Like a hotel receptionist who directs guests to different departments",
      realWorld:
        "Uber app talks to one gateway, which routes to 20+ microservices",
      whyImportant:
        "Simplifies client code, handles security, and provides monitoring",
      resources: [
        {
          name: "API Gateway Pattern",
          url: "https://www.nginx.com/learn/api-gateway/",
        },
        {
          name: "Kong Gateway",
          url: "https://konghq.com/products/kong-gateway",
        },
      ],
    },
    webhook: {
      title: "Webhooks",
      description: "Automatic real-time notifications between apps",
      analogy:
        "🔔 Like your doorbell ringing instead of constantly checking if someone arrived",
      realWorld:
        "Stripe sends webhooks when payments succeed, so you can email receipts",
      whyImportant: "Real-time updates, no constant polling, saves resources",
      resources: [
        {
          name: "Webhooks Explained",
          url: "https://hookdeck.com/webhooks/guides/what-are-webhooks",
        },
        {
          name: "Webhook Best Practices",
          url: "https://github.com/README-GENERATOR/Webhooks-Best-Practices",
        },
      ],
    },
    sharding: {
      title: "Database Sharding",
      description: "Splits large databases into smaller pieces",
      analogy:
        "📖 Like splitting a phone book by state instead of one giant book",
      realWorld: "Instagram stores users A-M in one database, N-Z in another",
      whyImportant:
        "Handles massive data, improves query speed, enables horizontal scaling",
      resources: [
        {
          name: "Sharding Guide",
          url: "https://www.mongodb.com/features/database-sharding-explained",
        },
        {
          name: "Database Sharding",
          url: "https://www.digitalocean.com/community/tutorials/understanding-database-sharding",
        },
      ],
    },
    proxy: {
      title: "Proxy Server",
      description: "Middleman between you and destination server",
      analogy:
        "🎭 Like sending a letter through a friend instead of mailing it directly",
      realWorld:
        "VPNs are proxies that hide your location and bypass restrictions",
      whyImportant: "Privacy, security, access control, and content filtering",
      resources: [
        {
          name: "Proxy Servers Explained",
          url: "https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/",
        },
        {
          name: "Forward vs Reverse Proxy",
          url: "https://www.nginx.com/resources/glossary/reverse-proxy-vs-load-balancer/",
        },
      ],
    },
    "message-queue": {
      title: "Message Queues",
      description: "Tasks wait in line to be processed",
      analogy: "📝 Like a to-do list where tasks are completed one by one",
      realWorld: "Instagram queues photo uploads, processes them in background",
      whyImportant:
        "Async processing, handles traffic spikes, prevents data loss",
      resources: [
        {
          name: "Message Queues Guide",
          url: "https://www.ibm.com/topics/message-queues",
        },
        {
          name: "RabbitMQ Tutorial",
          url: "https://www.rabbitmq.com/getstarted.html",
        },
      ],
    },
  };

  const demos = [
    { id: "rate-limiting", name: "Rate Limiting", icon: Shield },
    { id: "load-balancing", name: "Load Balancing", icon: Server },
    { id: "caching", name: "Caching", icon: Zap },
    { id: "cdn", name: "CDN", icon: Globe },
    { id: "microservices", name: "Microservices", icon: Box },
    { id: "api-gateway", name: "API Gateway", icon: Network },
    { id: "webhook", name: "Webhook", icon: Webhook },
    { id: "sharding", name: "Sharding", icon: Database },
    { id: "proxy", name: "Proxy", icon: Shield },
    { id: "message-queue", name: "Message Queue", icon: MessageSquare },
  ];

  const renderDemo = () => {
    switch (activeDemo) {
      case "rate-limiting":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div
                  className={`text-6xl transition-transform duration-300 ${
                    angryUser ? "animate-bounce" : ""
                  }`}
                >
                  {angryUser ? "😡" : "😊"}
                </div>
                <div className="text-3xl">→</div>
                <div className="text-6xl">🖥️</div>
              </div>
              <div
                className={`px-6 py-3 rounded-full text-xl font-bold ${
                  blocked ? "bg-red-500 animate-pulse" : "bg-green-500"
                }`}
              >
                {blocked ? "🚫 BLOCKED!" : "✅ Allowed"}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl font-bold">{requestCount}/5</div>
              <div className="flex-1">
                <div className="w-full bg-gray-700 rounded-full h-6">
                  <div
                    className={`h-6 rounded-full transition-all duration-500 ${
                      blocked ? "bg-red-500" : "bg-blue-500"
                    }`}
                    style={{
                      width: `${Math.min((requestCount / 5) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-yellow-900 bg-opacity-30 border-l-4 border-yellow-500 p-4 rounded">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> After 5 requests, the user
                gets temporarily blocked to prevent spam and server overload!
              </p>
            </div>
          </div>
        );

      case "load-balancing":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-center mb-6">
              <div
                className={`text-6xl inline-block transition-transform duration-300 ${
                  incomingRequest ? "animate-ping" : ""
                }`}
              >
                📨
              </div>
              <div className="text-sm text-gray-400 mt-2">Incoming Request</div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {servers.map((server) => (
                <div
                  key={server.id}
                  className={`bg-gray-700 p-4 rounded-lg transition-all duration-500 ${
                    incomingRequest && server.load < 50
                      ? "ring-4 ring-blue-500"
                      : ""
                  }`}
                >
                  <div className="text-5xl mb-2 text-center">
                    {server.emoji}
                  </div>
                  <div className="text-center text-sm mb-2">
                    Server {server.id}
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full transition-all duration-500 ${
                        server.load > 80
                          ? "bg-red-500"
                          : server.load > 50
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }`}
                      style={{ width: `${server.load}%` }}
                    />
                  </div>
                  <div className="text-center text-xs mt-1">
                    {server.load}% load
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-900 bg-opacity-30 border-l-4 border-blue-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Requests automatically go
                to the server with the lowest load. Watch the emojis change as
                servers get stressed! 😊 → 😅 → 😰
              </p>
            </div>
          </div>
        );

      case "caching":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex justify-center gap-8 mb-6">
              <div
                className={`text-center transition-transform duration-500 ${
                  lastRequest === "cache" ? "scale-125" : "scale-100"
                }`}
              >
                <div className="text-6xl mb-2">⚡</div>
                <div className="text-sm">Cache (Fast!)</div>
                <div className="text-xs text-gray-400">~10ms</div>
              </div>
              <div
                className={`text-center transition-transform duration-500 ${
                  lastRequest === "database" ? "scale-125" : "scale-100"
                }`}
              >
                <div className="text-6xl mb-2">🐌</div>
                <div className="text-sm">Database (Slow)</div>
                <div className="text-xs text-gray-400">~200ms</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-green-900 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5" />
                  <span className="text-sm">Cache Hits</span>
                </div>
                <div className="text-3xl font-bold">{cache.hits}</div>
              </div>
              <div className="bg-red-900 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-5 h-5" />
                  <span className="text-sm">Cache Misses</span>
                </div>
                <div className="text-3xl font-bold">{cache.misses}</div>
              </div>
            </div>

            <div className="bg-gray-700 p-4 rounded-lg">
              <div className="text-sm mb-2">Hit Rate (higher = better!)</div>
              <div className="text-3xl font-bold text-green-400">
                {cache.hits + cache.misses > 0
                  ? `${Math.round(
                      (cache.hits / (cache.hits + cache.misses)) * 100
                    )}%`
                  : "0%"}
              </div>
            </div>

            <div className="bg-purple-900 bg-opacity-30 border-l-4 border-purple-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Cached data is 20x faster!
                It's like having your favorite snacks in your pocket instead of
                going to the store every time. 🍪
              </p>
            </div>
          </div>
        );

      case "cdn":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-center mb-6">
              <div className="text-5xl mb-2">🌍</div>
              <div className="text-sm text-gray-400">
                You are in:{" "}
                <span className="font-bold text-white">{userLocation}</span>
              </div>
            </div>

            {travelAnimation && (
              <div className="text-center text-6xl animate-bounce mb-4">✈️</div>
            )}

            <div className="space-y-3">
              {cdnRequests.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  Click "Start" to see CDN magic! ✨
                </div>
              ) : (
                cdnRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-gray-700 p-4 rounded-lg flex justify-between items-center animate-fadeIn"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{req.emoji}</div>
                      <div>
                        <div className="text-sm font-semibold">
                          From: {req.from}
                        </div>
                        <div className="text-xs text-gray-400">
                          Server: {req.server}
                        </div>
                      </div>
                    </div>
                    <div
                      className={`px-4 py-2 rounded-full font-bold ${
                        req.latency === "20ms"
                          ? "bg-green-600"
                          : "bg-yellow-600"
                      }`}
                    >
                      {req.latency}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="bg-green-900 bg-opacity-30 border-l-4 border-green-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Content is served from the
                nearest server! Morocco → Europe = Fast ⚡ | Morocco → US =
                Slower 🐌
              </p>
            </div>
          </div>
        );

      case "microservices":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-center mb-6">
              <div className="text-5xl mb-2">🏢</div>
              <div className="text-sm text-gray-400">
                E-commerce App (Built with Microservices)
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {services.map((service) => (
                <div
                  key={service.name}
                  className={`bg-gray-700 p-4 rounded-lg transition-all duration-500 ${
                    currentService === service.name
                      ? "ring-4 ring-blue-500 scale-105"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-4xl">{service.icon}</div>
                    <div
                      className={`w-3 h-3 rounded-full ${
                        service.status === "running"
                          ? "bg-green-500 animate-pulse"
                          : "bg-red-500"
                      }`}
                    />
                  </div>
                  <div className="text-lg font-semibold">{service.name}</div>
                  <div className="text-sm text-gray-400">
                    Requests: {service.requests}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-indigo-900 bg-opacity-30 border-l-4 border-indigo-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Each service is
                independent! If payment crashes 💰, users can still browse 📦
                and login 🔐. No single point of failure!
              </p>
            </div>
          </div>
        );

      case "api-gateway":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="bg-blue-900 p-6 rounded-lg mb-6 text-center relative">
              <div
                className={`text-6xl mb-2 transition-transform duration-500 ${
                  gatewayAnimation ? "scale-125" : "scale-100"
                }`}
              >
                🚪
              </div>
              <div className="text-xl font-bold">API Gateway</div>
              <div className="text-xs text-gray-400">
                One entrance for everything!
              </div>
            </div>

            <div className="space-y-3">
              {gatewayRequests.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  Click "Start" to route requests! 🚀
                </div>
              ) : (
                gatewayRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-gray-700 p-4 rounded-lg flex justify-between items-center animate-fadeIn"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">→</div>
                      <div>
                        <div className="text-sm font-semibold">
                          {req.route} Service
                        </div>
                        <div className="text-xs text-gray-400">
                          {req.timestamp}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs bg-green-600 px-3 py-1 rounded-full">
                      {req.status}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="bg-cyan-900 bg-opacity-30 border-l-4 border-cyan-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Gateway is like a hotel
                receptionist directing guests to different departments - one
                entrance, many destinations!
              </p>
            </div>
          </div>
        );

      case "webhook":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-6">
              <div className="text-center flex-1">
                <div className="text-5xl mb-2">🏦</div>
                <div className="text-sm">Payment System</div>
              </div>
              <div
                className={`text-5xl transition-transform duration-500 ${
                  webhookAnimation ? "animate-ping" : ""
                }`}
              >
                📡
              </div>
              <div className="text-center flex-1">
                <div className="text-5xl mb-2">📧</div>
                <div className="text-sm">Your App</div>
              </div>
            </div>

            <div className="space-y-3">
              {webhooks.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  Waiting for events... 👂
                </div>
              ) : (
                webhooks.map((webhook) => (
                  <div
                    key={webhook.id}
                    className="bg-gray-700 p-4 rounded-lg animate-fadeIn"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{webhook.emoji}</div>
                        <div>
                          <div className="text-sm font-semibold">
                            {webhook.event}
                          </div>
                          <div className="text-xs text-gray-400">
                            {webhook.timestamp}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs bg-blue-600 px-3 py-1 rounded-full animate-pulse">
                        {webhook.status}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="bg-pink-900 bg-opacity-30 border-l-4 border-pink-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Events trigger automatic
                notifications! No need to keep asking "Did it happen yet?" -
                they tell YOU! 🔔
              </p>
            </div>
          </div>
        );

      case "sharding":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">
                🔍 Searching for:{" "}
                <span className="text-yellow-400 font-bold">
                  {searchQuery || "..."}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {shards.map((shard) => (
                <div
                  key={shard.id}
                  className={`bg-gray-700 p-4 rounded-lg transition-all duration-500 ${
                    searchQuery &&
                    ((searchQuery.toLowerCase() < "n" && shard.id === 1) ||
                      (searchQuery.toLowerCase() >= "n" && shard.id === 2))
                      ? "ring-4 ring-yellow-500 scale-105"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="text-4xl">{shard.emoji}</div>
                    <span className="font-semibold text-xl">
                      Shard {shard.id}
                    </span>
                  </div>
                  <div className="space-y-2 mb-3">
                    {shard.data.map((user, idx) => (
                      <div
                        key={idx}
                        className={`bg-gray-600 p-2 rounded text-sm transition-all ${
                          user === searchQuery ? "bg-yellow-600 scale-105" : ""
                        }`}
                      >
                        {user}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-400">
                    Queries:{" "}
                    <span className="font-semibold text-white text-xl">
                      {shard.queries}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-orange-900 bg-opacity-30 border-l-4 border-orange-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Users A-M in Shard 1, N-Z
                in Shard 2! Only the relevant shard is searched - like looking
                in one file cabinet instead of all of them! 📂
              </p>
            </div>
          </div>
        );

      case "proxy":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="text-center">
                <div className="text-5xl mb-2">🧑‍💻</div>
                <div className="text-sm">You</div>
              </div>
              <div
                className={`text-5xl transition-transform ${
                  proxyAnimation ? "animate-bounce" : ""
                }`}
              >
                →
              </div>
              <div className="text-center">
                <div className="text-5xl mb-2">🎭</div>
                <div className="text-sm">Proxy (Mask)</div>
              </div>
              <div className="text-5xl">→</div>
              <div className="text-center">
                <div className="text-5xl mb-2">🌐</div>
                <div className="text-sm">Website</div>
              </div>
            </div>

            <div className="space-y-3">
              {proxyRequests.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  Click "Start" to go incognito! 🕵️
                </div>
              ) : (
                proxyRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-gray-700 p-4 rounded-lg animate-fadeIn"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-5 h-5 text-green-400" />
                      <span className="text-xs bg-green-600 px-3 py-1 rounded-full">
                        {req.status}
                      </span>
                    </div>
                    <div className="text-sm space-y-2">
                      <div className="flex items-center gap-2">
                        <span>Your Real IP:</span>
                        <span className="text-red-400 line-through font-mono">
                          {req.from}
                        </span>
                        <span className="text-red-500">❌ Hidden!</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>Proxy IP:</span>
                        <span className="text-green-400 font-mono">
                          {req.via}
                        </span>
                        <span className="text-green-500">✅ Visible</span>
                      </div>
                      <div>
                        <span>Going to:</span>
                        <span className="text-blue-400 ml-2 font-mono">
                          {req.to}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="bg-teal-900 bg-opacity-30 border-l-4 border-teal-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Your real identity is
                hidden! The website only sees the proxy's IP, not yours. Perfect
                for privacy and bypassing restrictions! 🎭
              </p>
            </div>
          </div>
        );

      case "message-queue":
        return (
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-center mb-6">
              <div
                className={`text-6xl mb-2 ${
                  queueAnimation ? "animate-bounce" : ""
                }`}
              >
                📬
              </div>
              <div className="text-sm text-gray-400">
                Task Queue (Background Processing)
              </div>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">😴</div>
                  <div className="text-gray-500">
                    Queue is empty. Click "Start"!
                  </div>
                </div>
              ) : (
                messages
                  .slice()
                  .reverse()
                  .map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-4 rounded-lg flex items-center justify-between transition-all duration-500 ${
                        msg.status === "completed"
                          ? "bg-green-900"
                          : msg.status === "processing"
                          ? "bg-yellow-900 animate-pulse"
                          : "bg-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">
                          {msg.status === "completed"
                            ? "✅"
                            : msg.status === "processing"
                            ? "⚙️"
                            : "📋"}
                        </div>
                        <span className="font-semibold">{msg.text}</span>
                      </div>
                      <span className="text-sm capitalize px-3 py-1 bg-gray-900 rounded-full">
                        {msg.status}
                      </span>
                    </div>
                  ))
              )}
            </div>

            <div className="bg-lime-900 bg-opacity-30 border-l-4 border-lime-500 p-4 rounded mt-4">
              <p className="text-sm">
                <strong>🎯 What's happening:</strong> Tasks are queued and
                processed in the background! Users get instant confirmation
                while work happens behind the scenes. No waiting! ⏱️
              </p>
            </div>
          </div>
        );
    }
  };

  const currentConcept = conceptInfo[activeDemo];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Backend Concepts Simulator 🚀
          </h1>
          <p className="text-gray-300 text-lg">
            Learn by watching, not just reading!
          </p>
        </div>

        {/* Concept Selector */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-3 mb-6">
          {demos.map((demo) => (
            <button
              key={demo.id}
              onClick={() => {
                setActiveDemo(demo.id);
                resetDemo();
              }}
              className={`p-3 md:p-4 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                activeDemo === demo.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/50 scale-105"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {React.createElement(demo.icon, {
                className: "w-5 h-5 md:w-6 md:h-6 mx-auto mb-2",
              })}
              <div className="text-xs md:text-sm font-medium">{demo.name}</div>
            </button>
          ))}
        </div>

        {/* Concept Info Card */}
        <div className="bg-gradient-to-r from-indigo-900 to-purple-900 p-6 rounded-xl mb-6 border border-indigo-500">
          <div className="flex items-start gap-4">
            <Lightbulb className="w-8 h-8 text-yellow-400 flex-shrink-0" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">
                {currentConcept.title}
              </h2>
              <p className="text-gray-200 mb-3">{currentConcept.description}</p>
              <div className="bg-black bg-opacity-30 p-3 rounded-lg mb-3">
                <p className="text-yellow-300">
                  <strong>🎭 Simple Analogy:</strong> {currentConcept.analogy}
                </p>
              </div>
              <div className="bg-black bg-opacity-30 p-3 rounded-lg mb-3">
                <p className="text-green-300">
                  <strong>🌍 Real World:</strong> {currentConcept.realWorld}
                </p>
              </div>
              <div className="bg-black bg-opacity-30 p-3 rounded-lg">
                <p className="text-blue-300">
                  <strong>💡 Why It Matters:</strong>{" "}
                  {currentConcept.whyImportant}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            {isRunning
              ? React.createElement(Pause, { className: "w-6 h-6" })
              : React.createElement(Play, { className: "w-6 h-6" })}
            {isRunning ? "Pause" : "Start Demo"}
          </button>
          <button
            onClick={resetDemo}
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            {React.createElement(RotateCcw, { className: "w-6 h-6" })}
            Reset
          </button>
        </div>

        {/* Demo Area */}
        <div className="mb-6">{renderDemo()}</div>

        {/* Learning Resources */}
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-blue-400" />
            <h3 className="text-xl font-bold">📚 Learn More</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {currentConcept.resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-gray-700 hover:bg-gray-600 p-4 rounded-lg transition-all group"
              >
                <span className="font-medium">{resource.name}</span>
                <ExternalLink className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-400">
          <p>Made with ❤️ for developers who learn by doing</p>
          <p className="text-sm mt-2">
            🎮 Play around and master backend concepts!
          </p>
        </div>
      </div>
    </div>
  );
};

export default BackendSimulator;
