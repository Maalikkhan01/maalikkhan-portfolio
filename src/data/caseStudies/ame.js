const ameCaseStudy = {
  overview:
    "AME Billing ERP is a full-stack retail management application designed to bring billing, inventory, customer accounts, payments, reporting, and data management into a centralized system.",

  objective:
    "Develop a modular business application that supports everyday retail workflows while separating user interfaces, API communication, business logic, and database operations.",

  targetUsers: [
    "Small retail businesses",
    "Store owners",
    "Billing operators",
    "Retail staff",
  ],

  architecture: [
    {
      title: "Presentation Layer",
      technologies: "React · React Router · Tailwind CSS",
      description:
        "Page-based interfaces, reusable components, protected navigation, and custom hooks for managing application workflows.",
    },
    {
      title: "API Communication",
      technologies: "Axios · HTTP · Bearer Tokens",
      description:
        "A centralized Axios client attaches authentication tokens to requests and handles unauthorized responses.",
    },
    {
      title: "Application Layer",
      technologies: "Node.js · Express",
      description:
        "Modular API routes, controllers, middleware, and service modules organize backend functionality.",
    },
    {
      title: "Business Logic",
      technologies: "JavaScript · Service Modules",
      description:
        "Dedicated utilities and services handle accounting calculations, ledger entries, customer balances, and data management.",
    },
    {
      title: "Data Layer",
      technologies: "MongoDB · Mongoose",
      description:
        "Document schemas, references, validation rules, and indexes organize persistent business data.",
    },
  ],

  engineering: [
    {
      title: "Modular Application Architecture",
      description:
        "The application separates frontend pages, reusable components, hooks, and API services from backend routes, controllers, middleware, models, and business services.",
    },
    {
      title: "Centralized API Communication",
      description:
        "Axios interceptors attach bearer tokens to outgoing requests and redirect users to the login page when unauthorized responses are received.",
    },
    {
      title: "Authentication and Access Management",
      description:
        "The backend verifies JWT bearer tokens, checks account availability, and uses bcrypt for owner password hashing and login verification. User schemas define Owner and Staff roles.",
    },
    {
      title: "Multi-Unit Product Modeling",
      description:
        "Product schemas support count, weight, volume, and packed measurement types, with unit-specific prices, cost prices, stock quantities, and low-stock thresholds.",
    },
    {
      title: "Customer Ledger Architecture",
      description:
        "A dedicated ledger model represents sales, payments, returns, adjustments, opening balances, and other transaction categories.",
    },
    {
      title: "Customer Balance Calculation",
      description:
        "A customer balance service calculates outstanding amounts from debit and credit ledger entries and updates the stored customer balance.",
    },
    {
      title: "Accounting Utilities",
      description:
        "Dedicated accounting functions define rate validation, quantity precision, line amounts, subtotals, upward rounding, and outstanding due calculations.",
    },
    {
      title: "Sequential Invoice Numbering",
      description:
        "A MongoDB counter uses an atomic increment operation to generate sequential invoice identifiers containing the year and a padded sequence number.",
    },
    {
      title: "Search Request Management",
      description:
        "The billing hook uses debounced customer and product searches. Product requests use AbortController to cancel outdated requests.",
    },
    {
      title: "Hold and Resume Billing",
      description:
        "The frontend billing workflow supports saving unfinished bills, restoring their customer and item data, updating held bills, and submitting completed invoices.",
    },
    {
      title: "Database Indexing",
      description:
        "Mongoose schemas define indexes for product names, customer searches, bill dates, customer references, and ledger transaction queries.",
    },
    {
      title: "Backup and Restore",
      description:
        "The backup service exports four business collections with a manifest. The restore service performs structural validation and compatibility checks before restoring those collections using a database transaction.",
    },
  ],

  dataModels: [
    {
      name: "Product",
      description:
        "Product information, measurement types, unit pricing, cost prices, and inventory quantities.",
    },
    {
      name: "Customer",
      description:
        "Customer identity, contact information, account status, and outstanding balance.",
    },
    {
      name: "Bill",
      description:
        "Invoice identifiers, customer references, embedded line items, payment information, and return status.",
    },
    {
      name: "Ledger",
      description:
        "Customer transactions, bill references, transaction categories, payment modes, and recorded balances.",
    },
    {
      name: "User",
      description:
        "Application accounts, authentication data, role definitions, and account availability.",
    },
    {
      name: "HoldBill",
      description:
        "Unfinished billing sessions containing customer details and selected products.",
    },
    {
      name: "Counter",
      description:
        "Persistent sequence values used for generating invoice identifiers.",
    },
  ],

  workflows: [
    {
      title: "Billing Workflow",
      steps: [
        "Search and select a customer",
        "Search and select a product",
        "Choose the product unit",
        "Enter quantity and selling rate",
        "Add products to the billing list",
        "Hold the bill or submit it",
        "Navigate to the generated invoice",
      ],
    },
    {
      title: "Authentication Workflow",
      steps: [
        "Submit login credentials",
        "Verify the user account",
        "Compare the password hash",
        "Receive an authentication token",
        "Attach the token to API requests",
        "Verify the token on the backend",
        "Check the account status",
      ],
    },
    {
      title: "Backup and Restore Workflow",
      steps: [
        "Read supported business collections",
        "Generate backup data and manifest",
        "Validate the backup structure",
        "Check backup compatibility",
        "Start a database transaction",
        "Restore supported collections",
        "Commit or abort the transaction",
      ],
    },
  ],

  learnings: [
    "Organizing full-stack applications using modular frontend and backend layers.",
    "Designing document schemas for interconnected business entities.",
    "Managing authenticated API communication and unauthorized responses.",
    "Separating accounting rules from application interface logic.",
    "Working with customer ledger entries and outstanding balances.",
    "Managing asynchronous search requests and cancellation.",
    "Implementing persistent counters for business document identifiers.",
    "Understanding database transactions through backup restoration.",
  ],

  improvements: [
    {
      title: "Accounting Consistency",
      description:
        "Unify calculation rules across billing workflows and introduce automated tests for rounding, returns, payments, and outstanding balances.",
    },
    {
      title: "Transaction Integrity",
      description:
        "Review atomicity, concurrent updates, and consistency across billing, inventory, and ledger operations.",
    },
    {
      title: "Backup Coverage",
      description:
        "Expand backup coverage and verify relationships, sequence counters, and recovery behavior across all required collections.",
    },
    {
      title: "Security Hardening",
      description:
        "Review route-level authorization, token storage, input validation, and authentication rate-limit coverage.",
    },
    {
      title: "Automated Testing",
      description:
        "Expand unit, integration, and end-to-end testing for critical business workflows.",
    },
    {
      title: "Performance and Scalability",
      description:
        "Evaluate ledger aggregation, pagination, database query performance, and large dataset behavior.",
    },
  ],

  screenshots: [],

  projectStatus: "Functional development project",
};

export default ameCaseStudy;
