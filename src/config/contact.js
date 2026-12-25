export const contactConfig = {
  apiUrl: "https://api.web3forms.com/submit",

  requestTimeout: 15000,

  submissionCooldown: 30000,

  captchaSiteKey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2",

  senderName: "Maalik Portfolio",

  subjectPrefix: "Portfolio Inquiry",

  limits: {
    name: {
      min: 2,
      max: 100,
    },

    email: {
      max: 254,
    },

    message: {
      min: 10,
      max: 1000,
    },
  },
};

export default contactConfig;
