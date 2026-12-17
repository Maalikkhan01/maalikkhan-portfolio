const twillerCaseStudy = {
  overview:
    "Twiller is a full-stack social media application inspired by Twitter, designed to explore modern social networking, content publishing, user engagement, real-time communication, and account management.",

  objective:
    "Build a modular social networking application that combines a TypeScript-based frontend, versioned backend APIs, cloud authentication, persistent data models, and event-driven communication.",

  targetUsers: [
    "Social media users",
    "Content creators",
    "Online communities",
    "Multilingual users",
  ],

  architecture: [
    {
      title: "Presentation Layer",
      technologies: "Next.js · React · TypeScript",
      description:
        "A component-based frontend organized around application pages, social feeds, user profiles, messaging interfaces, settings, and reusable UI components.",
    },
    {
      title: "Authentication Layer",
      technologies: "Firebase Authentication · Firebase Admin",
      description:
        "Firebase provides identity management, while backend authentication middleware verifies identity tokens and resolves application user accounts.",
    },
    {
      title: "API Communication",
      technologies: "Axios · REST API · HTTP",
      description:
        "A centralized API communication layer connects frontend interactions with backend endpoints and authenticated application workflows.",
    },
    {
      title: "Application Layer",
      technologies: "Node.js · Express",
      description:
        "The backend organizes social networking functionality through modular routes, controllers, middleware, and service modules, including a versioned V2 API.",
    },
    {
      title: "Real-Time Communication",
      technologies: "Socket.IO · WebSockets",
      description:
        "Authenticated socket connections and user-specific rooms support event-driven communication and targeted notification delivery.",
    },
    {
      title: "Data Layer",
      technologies: "MongoDB · Mongoose",
      description:
        "Document schemas, references, compound indexes, and optional database transactions organize interconnected social networking data.",
    },
    {
      title: "External Integrations",
      technologies: "Razorpay · ImgBB · Resend",
      description:
        "External service integrations support payment order creation, webhook verification, image hosting, and subscription invoice emails.",
    },
  ],

  engineering: [
    {
      title: "Versioned REST API Architecture",
      description:
        "The backend introduces a dedicated V2 API with separate modules for posts, engagement, users, messaging, discovery, communities, lists, spaces, and account security.",
    },
    {
      title: "Firebase Authentication",
      description:
        "Firebase identity tokens are verified on the backend, and authenticated identities are associated with application-specific MongoDB user records.",
    },
    {
      title: "Authenticated Socket Connections",
      description:
        "Socket.IO middleware verifies Firebase identity tokens during connection establishment and associates recognized users with dedicated communication rooms.",
    },
    {
      title: "Event-Driven Notifications",
      description:
        "The notification workflow identifies matching post keywords, stores notification records, and emits targeted events to eligible users through Socket.IO.",
    },
    {
      title: "Advanced Content Modeling",
      description:
        "The post schema represents text, images, audio references, GIFs, polls, hashtags, mentions, link previews, replies, quotes, and repost relationships.",
    },
    {
      title: "Threaded Conversation Modeling",
      description:
        "Parent and root post references, combined with depth tracking, represent nested replies and threaded social conversations.",
    },
    {
      title: "Poll Validation",
      description:
        "Poll creation validates question length, option counts, unique choices, and expiration dates before storing structured voting data.",
    },
    {
      title: "Content Discovery",
      description:
        "Post retrieval supports search queries, hashtag and mention filtering, pagination, author filtering, and engagement-based sorting.",
    },
    {
      title: "Social Engagement",
      description:
        "Conditional database updates and set-based operations help manage likes, reposts, and bookmarks while reducing duplicate interactions.",
    },
    {
      title: "Direct Messaging Architecture",
      description:
        "Separate conversation and message models represent private and group conversations, participants, message requests, media references, and read status.",
    },
    {
      title: "Content Visibility Rules",
      description:
        "Dedicated security utilities construct visibility filters from blocked and muted accounts, moderation flags, private account settings, and reply restrictions.",
    },
    {
      title: "Database Indexing",
      description:
        "MongoDB indexes support user discovery, post retrieval, conversation history, engagement queries, and uniqueness constraints for selected relationships.",
    },
    {
      title: "Optional Database Transactions",
      description:
        "A transaction service groups related database operations using Mongoose sessions where supported, with a non-transactional compatibility fallback.",
    },
    {
      title: "Media Upload Management",
      description:
        "The image upload workflow applies file-size limits, MIME-type and extension checks, temporary file storage, external image hosting, and temporary file cleanup.",
    },
    {
      title: "Password Recovery",
      description:
        "The password recovery service generates cryptographically random reset tokens, stores SHA-256 token hashes, checks expiration, and removes tokens after password updates.",
    },
    {
      title: "API Rate Limiting",
      description:
        "Dedicated rate-limit configurations restrict authentication, OTP, upload, write, and payment requests according to their respective usage patterns.",
    },
    {
      title: "Multilingual Configuration",
      description:
        "The internationalization configuration defines six supported languages and dynamically loads corresponding translation resources.",
    },
    {
      title: "Subscription Payment Integration",
      description:
        "The payment service integrates Razorpay order creation, HMAC-SHA256 webhook signature verification, payment records, subscription expiry calculations, and invoice email delivery.",
    },
    {
      title: "Account Security Checkpoints",
      description:
        "Login security middleware evaluates device information and session verification requirements, including additional OTP checkpoints for selected login conditions.",
    },
    {
      title: "Environment Configuration",
      description:
        "Backend startup validates required environment configuration, restricts configured CORS origins, and establishes the database connection before starting the HTTP server.",
    },
  ],

  dataModels: [
    {
      name: "User",
      description:
        "Account information, profiles, social relationships, privacy settings, notification preferences, and subscription state.",
    },
    {
      name: "Tweet",
      description:
        "Published content, engagement counters, media references, polls, mentions, hashtags, and threaded post relationships.",
    },
    {
      name: "Conversation",
      description:
        "Private and group conversations, participants, administrators, message requests, and conversation activity.",
    },
    {
      name: "Message",
      description:
        "Conversation references, message content, sender information, media references, and read status.",
    },
    {
      name: "Bookmark",
      description:
        "Saved post relationships with a compound uniqueness constraint for each user and post combination.",
    },
    {
      name: "Community",
      description:
        "Community ownership, moderators, membership, descriptions, hashtags, and privacy configuration.",
    },
    {
      name: "List",
      description:
        "User-created collections with ownership, membership, descriptions, and privacy settings.",
    },
    {
      name: "Space",
      description:
        "Space metadata, host information, participants, scheduling, and lifecycle status.",
    },
    {
      name: "SubscriptionPayment",
      description:
        "Payment order identifiers, user references, subscription plans, payment status, and processing timestamps.",
    },
  ],

  workflows: [
    {
      title: "Authentication Workflow",
      steps: [
        "Authenticate through Firebase",
        "Obtain an identity token",
        "Send an authenticated API request",
        "Verify the identity token",
        "Resolve the application user",
        "Apply relevant security checks",
        "Return the requested application data",
      ],
    },
    {
      title: "Content Publishing Workflow",
      steps: [
        "Compose a social media post",
        "Submit content to the backend",
        "Validate content and references",
        "Extract hashtags, mentions, and links",
        "Construct the post document",
        "Persist content and related updates",
        "Return the populated post",
      ],
    },
    {
      title: "Real-Time Notification Workflow",
      steps: [
        "Establish an authenticated socket connection",
        "Associate the connection with a user room",
        "Publish a matching keyword post",
        "Identify eligible notification recipients",
        "Create notification records",
        "Emit targeted notification events",
      ],
    },
    {
      title: "Media Upload Workflow",
      steps: [
        "Select an image",
        "Submit an authenticated upload request",
        "Validate file type and size",
        "Store the file temporarily",
        "Upload to the image hosting service",
        "Return the hosted image URL",
        "Remove the temporary file",
      ],
    },
    {
      title: "Password Recovery Workflow",
      steps: [
        "Submit an email or phone identifier",
        "Check request rate limits",
        "Resolve the Firebase account",
        "Generate a random reset token",
        "Store its hash and expiration",
        "Deliver the password reset link",
        "Validate the token and update the password",
        "Remove the consumed reset token",
      ],
    },
  ],

  learnings: [
    "Developing component-based applications using Next.js and TypeScript.",
    "Organizing backend functionality through versioned REST APIs.",
    "Integrating cloud authentication with application-specific user records.",
    "Managing authenticated real-time connections and targeted events.",
    "Designing document schemas for interconnected social networking entities.",
    "Implementing structured content validation and media upload workflows.",
    "Understanding privacy controls and authorization requirements.",
    "Using database indexes and transactions for related operations.",
    "Integrating payment services and verifying webhook signatures.",
    "Managing internationalization and dynamically loaded translation resources.",
    "Separating controllers, middleware, services, and persistence logic.",
    "Recognizing security and consistency challenges in complex applications.",
  ],

  improvements: [
    {
      title: "Authorization Consistency",
      description:
        "Unify privacy and authorization rules across legacy and versioned endpoints, including post visibility and referenced content access.",
    },
    {
      title: "Registration Hardening",
      description:
        "Restrict accepted registration fields and bind account creation to the verified authentication identity.",
    },
    {
      title: "Transaction Integrity",
      description:
        "Review non-transactional fallback behavior and introduce consistency guarantees for related database updates.",
    },
    {
      title: "Password Recovery Security",
      description:
        "Strengthen password requirements and ensure reset tokens are consumed atomically to prevent concurrent reuse.",
    },
    {
      title: "Real-Time Scalability",
      description:
        "Evaluate distributed event delivery, connection recovery, notification reliability, and multi-instance deployment requirements.",
    },
    {
      title: "Payment Reliability",
      description:
        "Validate webhook processing, retry behavior, payment reconciliation, and subscription activation through sandbox integration tests.",
    },
    {
      title: "Performance Optimization",
      description:
        "Evaluate feed pagination, query efficiency, media delivery, frontend bundle size, and large social graph behavior.",
    },
    {
      title: "Automated Testing",
      description:
        "Introduce comprehensive unit, integration, and end-to-end tests for authentication, content publishing, messaging, privacy, and payments.",
    },
  ],

  screenshots: [],

  projectStatus: "Full-stack development project",
};

export default twillerCaseStudy;
