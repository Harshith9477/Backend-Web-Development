
'use strict';

const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Maximum 5 attempts per IP
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true
});

// In a multi-instance deployment, rate-limit-redis can be used
// to replace the default in-memory store with a shared Redis store.
// In-memory counters are maintained separately by each Node.js instance.
// Behind a load balancer, requests can reach different instances,
// allowing users to exceed the intended rate limit.
// Redis shares one counter across all instances.

module.exports = authLimiter;
