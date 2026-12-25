const twillerCaseStudy = {
  overview:
    "Twiller is a full-stack social networking application focused on content publishing, social engagement, real-time messaging, and account management.",

  objective:
    "Develop a modular social application with reliable authentication, consistent content visibility, and real-time interactions. This case study describes the locally refined version documented in the project cleanup report.",

  targetUsers: ["Social media users", "Content creators", "Multilingual users"],

  architecture: [
    {
      title: "Presentation Layer",
      technologies: "Next.js · React · TypeScript · Tailwind CSS",
      description:
        "A component-based frontend with social feeds, profiles, messaging, search, settings, and reusable interface components.",
    },
    {
      title: "Authentication Layer",
      technologies: "Firebase Authentication · Firebase Admin",
      description:
        "Firebase identity tokens are verified by the backend and associated with application-specific user accounts through their Firebase UID.",
    },
    {
      title: "API Communication",
      technologies: "Axios · REST API",
      description:
        "Authenticated HTTP requests connect frontend interactions with versioned backend endpoints.",
    },
    {
      title: "Application Layer",
      technologies: "Node.js · Express.js · Zod",
      description:
        "Modular routes, controllers, validation middleware, and shared services organize application functionality.",
    },
    {
      title: "Real-Time Communication",
      technologies: "Socket.IO · WebSocket",
      description:
        "Authenticated socket connections support live messaging, post updates, and targeted keyword notifications.",
    },
    {
      title: "Data Layer",
      technologies: "MongoDB · Mongoose",
      description:
        "Document models and database indexes organize users, posts, bookmarks, conversations, and notifications.",
    },
    {
      title: "External Integrations",
      technologies: "ImgBB · Cloudinary · Resend · Twilio",
      description:
        "Provider adapters support media hosting and account recovery. Live external-provider verification remains pending.",
    },
  ],

  engineering: [
    {
      title: "Versioned REST API",
      description:
        "Application endpoints are organized under a modular V2 API with consistent response handling and request validation.",
    },
    {
      title: "Identity-Based Authentication",
      description:
        "Firebase UID-based account resolution prevents email identifiers from incorrectly resolving another application account.",
    },
    {
      title: "Centralized Content Visibility",
      description:
        "A shared post service applies viewer-specific visibility rules across feeds, search, bookmarks, and referenced content.",
    },
    {
      title: "Content Publishing",
      description:
        "A unified publishing workflow supports text, media references, GIFs, polls, hashtags, mentions, replies, and quotes.",
    },
    {
      title: "Social Engagement",
      description:
        "Conditional database operations support likes, reposts, bookmarks, and poll voting while reducing duplicate interactions.",
    },
    {
      title: "Real-Time Messaging",
      description:
        "Authenticated sockets and conversation membership checks support direct messaging and recipient-controlled message requests.",
    },
    {
      title: "Privacy Controls",
      description:
        "Private account settings, blocking, muting, and content visibility checks restrict access to relevant application data.",
    },
    {
      title: "Media Validation",
      description:
        "Image and audio uploads apply size limits and file-content validation before accepting supported media.",
    },
    {
      title: "Password Recovery",
      description:
        "Short-lived, single-use reset tokens support password recovery through configured delivery providers.",
    },
    {
      title: "Multilingual Interface",
      description:
        "Six language resources support internationalization with persisted user language preferences.",
    },
    {
      title: "Session Management",
      description:
        "Authentication restoration, sign-out cleanup, and refreshed socket tokens help prevent stale account state.",
    },
    {
      title: "Local Test Verification",
      description:
        "The cleanup report records 17 backend tests and 82 HTTP integration checks passing against isolated local services, alongside frontend build, lint, TypeScript, and browser verification.",
    },
  ],

  dataModels: [
    {
      name: "User",
      description:
        "Identity, profile information, social relationships, privacy settings, and preferences.",
    },
    {
      name: "Tweet",
      description:
        "Posts, media references, polls, engagement data, hashtags, mentions, and threaded relationships.",
    },
    {
      name: "Bookmark",
      description: "Relationships between users and their saved posts.",
    },
    {
      name: "Conversation",
      description:
        "Conversation participants, message request state, and conversation activity.",
    },
    {
      name: "Message",
      description:
        "Conversation references, sender information, message content, and read state.",
    },
    {
      name: "KeywordNotification",
      description:
        "Stored keyword-related notifications associated with eligible users.",
    },
    {
      name: "LoginHistory",
      description: "Recent account activity and device information.",
    },
    {
      name: "PasswordResetToken",
      description:
        "Hashed account recovery tokens with expiration and consumption state.",
    },
  ],

  workflows: [
    {
      title: "Authentication Workflow",
      steps: [
        "Authenticate through Firebase",
        "Obtain the current identity token",
        "Verify the token on the backend",
        "Resolve the user by Firebase UID",
        "Return the authenticated profile",
      ],
    },
    {
      title: "Content Publishing Workflow",
      steps: [
        "Compose a post",
        "Submit an authenticated request",
        "Validate the content and references",
        "Process hashtags and mentions",
        "Persist the post",
        "Return the updated post data",
      ],
    },
    {
      title: "Direct Messaging Workflow",
      steps: [
        "Select a conversation or another user",
        "Create or accept a message request",
        "Verify conversation membership",
        "Submit the message",
        "Persist the message",
        "Deliver updates through Socket.IO",
      ],
    },
    {
      title: "Account Recovery Workflow",
      steps: [
        "Submit an account identifier",
        "Validate the request and rate limit",
        "Generate a short-lived reset token",
        "Deliver a reset link through a configured provider",
        "Validate and consume the token",
        "Update the Firebase password",
      ],
    },
  ],

  learnings: [
    "Building full-stack applications with Next.js and TypeScript.",
    "Organizing backend functionality through versioned REST APIs.",
    "Integrating Firebase authentication with MongoDB user records.",
    "Managing authenticated real-time communication.",
    "Implementing consistent authorization and privacy checks.",
    "Validating structured content and media uploads.",
    "Simplifying application architecture by removing unused modules.",
    "Testing multi-account workflows using isolated local services.",
  ],

  improvements: [
    {
      title: "External Provider Verification",
      description:
        "Verify live Firebase authentication, image hosting, hosted audio storage, and recovery delivery through configured providers.",
    },
    {
      title: "Private Media Access",
      description:
        "Improve authorization for media URLs so that content visibility rules extend to uploaded media.",
    },
    {
      title: "Private Account Workflow",
      description:
        "Extend the existing private-account behavior with an explicit follow-request approval workflow if required.",
    },
    {
      title: "Database Consistency",
      description:
        "Verify transaction behavior and existing database compatibility using isolated replica-set testing.",
    },
    {
      title: "Source Version Synchronization",
      description:
        "Verify that the linked GitHub repository reflects the refined local implementation before presenting it as the latest source.",
    },
  ],

  screenshots: [],

  projectStatus: "Locally tested full-stack development project",
};

export default twillerCaseStudy;
