// mockAPIs.js - Mock API functions for credit card operations

// Utility function to simulate API delay
const simulateDelay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms));

// Generate random reference ID
const generateRefId = (prefix) => {
  return `${prefix}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

// Mock user data (in production, this would come from backend)
const mockUserData = {
  userId: "USR123456",
  name: "John Doe",
  cardNumber: "**** **** **** 4321",
  creditLimit: 50000,
  availableCredit: 35000,
  outstanding: 15000,
  minDue: 750,
  dueDate: "2024-12-25",
  cardStatus: "ACTIVE",
  rewardPoints: 1250,
  lastPaymentDate: "2024-11-20",
  lastPaymentAmount: 12000
};

// Mock transaction data
const mockTransactions = [
  { 
    id: "TXN001", 
    date: "2024-12-05", 
    merchant: "Amazon India", 
    category: "Shopping",
    amount: 2499, 
    status: "Success",
    type: "Online"
  },
  { 
    id: "TXN002", 
    date: "2024-12-04", 
    merchant: "Swiggy", 
    category: "Food",
    amount: 450, 
    status: "Success",
    type: "Online"
  },
  { 
    id: "TXN003", 
    date: "2024-12-03", 
    merchant: "Shell Petrol Pump", 
    category: "Fuel",
    amount: 3000, 
    status: "Success",
    type: "POS"
  },
  { 
    id: "TXN004", 
    date: "2024-12-01", 
    merchant: "Flipkart", 
    category: "Shopping",
    amount: 5999, 
    status: "Success",
    type: "Online"
  },
  { 
    id: "TXN005", 
    date: "2024-11-28", 
    merchant: "BookMyShow", 
    category: "Entertainment",
    amount: 800, 
    status: "Success",
    type: "Online"
  }
];

// API Functions

/**
 * Check account balance and credit details
 * @returns {Promise<Object>} Account balance information
 */
export const checkBalance = async () => {
  await simulateDelay(1000);
  
  return {
    success: true,
    data: {
      userId: mockUserData.userId,
      cardNumber: mockUserData.cardNumber,
      creditLimit: mockUserData.creditLimit,
      availableCredit: mockUserData.availableCredit,
      outstanding: mockUserData.outstanding,
      minDue: mockUserData.minDue,
      totalDue: mockUserData.outstanding,
      dueDate: mockUserData.dueDate,
      rewardPoints: mockUserData.rewardPoints,
      cardStatus: mockUserData.cardStatus
    },
    timestamp: new Date().toISOString()
  };
};

/**
 * Block credit card (for lost/stolen cards)
 * @returns {Promise<Object>} Block confirmation
 */
export const blockCard = async () => {
  await simulateDelay(1500);
  
  const referenceId = generateRefId("BLK");
  
  return {
    success: true,
    message: "Your card has been blocked successfully for security reasons. A replacement card will be dispatched to your registered address within 2-3 business days.",
    referenceId: referenceId,
    replacementCardETA: "7-10 business days",
    trackingAvailable: true,
    cardNumber: mockUserData.cardNumber,
    blockTimestamp: new Date().toISOString()
  };
};

/**
 * Unblock/Reactivate temporarily blocked card
 * @returns {Promise<Object>} Unblock confirmation
 */
export const unblockCard = async () => {
  await simulateDelay(1000);
  
  return {
    success: true,
    message: "Your card has been unblocked successfully. You can now use it for transactions.",
    cardNumber: mockUserData.cardNumber,
    timestamp: new Date().toISOString()
  };
};

/**
 * Get recent transactions
 * @param {number} limit - Number of transactions to fetch
 * @returns {Promise<Object>} List of recent transactions
 */
export const getRecentTransactions = async (limit = 5) => {
  await simulateDelay(1200);
  
  return {
    success: true,
    count: mockTransactions.length,
    transactions: mockTransactions.slice(0, limit),
    totalSpent: mockTransactions.reduce((sum, txn) => sum + txn.amount, 0),
    timestamp: new Date().toISOString()
  };
};

/**
 * Get specific transaction details
 * @param {string} transactionId - Transaction ID
 * @returns {Promise<Object>} Transaction details
 */
export const getTransactionDetails = async (transactionId) => {
  await simulateDelay(800);
  
  const transaction = mockTransactions.find(t => t.id === transactionId) || mockTransactions[0];
  
  return {
    success: true,
    transaction: {
      ...transaction,
      merchantContact: "+91-XX-XXXX-XXXX",
      merchantLocation: "Mumbai, Maharashtra",
      authCode: "AUT" + Math.random().toString(36).substr(2, 6).toUpperCase(),
      cardLast4: "4321",
      paymentMethod: "Credit Card"
    },
    timestamp: new Date().toISOString()
  };
};

/**
 * Convert purchase to EMI
 * @param {number} amount - Transaction amount
 * @param {number} tenure - EMI tenure in months
 * @returns {Promise<Object>} EMI conversion details
 */
export const convertToEMI = async (amount, tenure = 6) => {
  await simulateDelay(1000);
  
  const interestRate = 0.12; // 12% p.a.
  const monthlyRate = interestRate / 12;
  const emiAmount = Math.round((amount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                    (Math.pow(1 + monthlyRate, tenure) - 1));
  const totalAmount = emiAmount * tenure;
  const totalInterest = totalAmount - amount;
  const processingFee = Math.max(99, Math.round(amount * 0.01));
  
  return {
    success: true,
    message: `Transaction of ₹${amount.toLocaleString()} converted to ${tenure}-month EMI successfully.`,
    emiDetails: {
      principalAmount: amount,
      tenure: tenure,
      emiAmount: emiAmount,
      interestRate: "12% p.a.",
      totalInterest: totalInterest,
      totalPayable: totalAmount,
      processingFee: processingFee,
      firstEMIDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      emiSchedule: Array.from({ length: tenure }, (_, i) => ({
        installmentNumber: i + 1,
        dueDate: new Date(Date.now() + (i + 1) * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        amount: emiAmount,
        status: "Upcoming"
      }))
    },
    referenceId: generateRefId("EMI"),
    timestamp: new Date().toISOString()
  };
};

/**
 * Raise a transaction dispute
 * @param {string} transactionId - Transaction ID to dispute
 * @param {string} reason - Dispute reason
 * @returns {Promise<Object>} Dispute confirmation
 */
export const raiseDispute = async (transactionId, reason = "Incorrect charge") => {
  await simulateDelay(1500);
  
  const disputeId = generateRefId("DSP");
  
  return {
    success: true,
    message: "Dispute raised successfully. Our team will investigate and respond within 7 working days.",
    disputeDetails: {
      disputeId: disputeId,
      transactionId: transactionId,
      reason: reason,
      status: "Under Investigation",
      raisedDate: new Date().toISOString().split('T')[0],
      expectedResolution: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      temporaryCredit: false,
      requiresDocuments: true,
      documentsNeeded: ["Transaction screenshot", "Merchant communication", "Proof of issue"]
    },
    nextSteps: [
      "Upload supporting documents in app",
      "Track dispute status regularly",
      "Response expected within 7 working days",
      "Check email for updates"
    ],
    contactSupport: "1800-XXX-XXXX",
    timestamp: new Date().toISOString()
  };
};

/**
 * Make a payment
 * @param {number} amount - Payment amount
 * @param {string} method - Payment method
 * @returns {Promise<Object>} Payment confirmation
 */
export const makePayment = async (amount, method = "UPI") => {
  await simulateDelay(2000);
  
  // Simulate payment processing
  const isSuccess = Math.random() > 0.1; // 90% success rate
  
  if (isSuccess) {
    // Update mock outstanding balance
    mockUserData.outstanding -= amount;
    mockUserData.availableCredit += amount;
    mockUserData.lastPaymentDate = new Date().toISOString().split('T')[0];
    mockUserData.lastPaymentAmount = amount;
    
    return {
      success: true,
      message: "Payment processed successfully!",
      paymentDetails: {
        amount: amount,
        method: method,
        transactionId: generateRefId("PAY"),
        timestamp: new Date().toISOString(),
        creditedOn: new Date().toISOString().split('T')[0],
        newOutstanding: mockUserData.outstanding,
        availableCredit: mockUserData.availableCredit,
        paymentStatus: "Success",
        receiptNumber: generateRefId("RCP")
      },
      timestamp: new Date().toISOString()
    };
  } else {
    return {
      success: false,
      message: "Payment failed. Please try again or use a different payment method.",
      error: "PAYMENT_GATEWAY_ERROR",
      retryAllowed: true,
      timestamp: new Date().toISOString()
    };
  }
};

/**
 * Setup autopay
 * @param {string} accountNumber - Bank account number
 * @param {string} type - Autopay type (MINIMUM/TOTAL/FIXED)
 * @param {number} amount - Fixed amount (if type is FIXED)
 * @returns {Promise<Object>} Autopay setup confirmation
 */
export const setupAutopay = async (accountNumber, type = "TOTAL", amount = null) => {
  await simulateDelay(1500);
  
  return {
    success: true,
    message: "Autopay has been set up successfully. Your payments will be auto-debited 2 days before the due date.",
    autopayDetails: {
      accountNumber: `XXXX${accountNumber.slice(-4)}`,
      type: type,
      amount: type === "FIXED" ? amount : null,
      deductionDay: "2 days before due date",
      status: "ACTIVE",
      effectiveFrom: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      mandateId: generateRefId("MND"),
      bankName: "HDFC Bank",
      ifscCode: "HDFC0000001"
    },
    nextDeduction: {
      date: "2024-12-23",
      estimatedAmount: type === "TOTAL" ? mockUserData.outstanding : mockUserData.minDue
    },
    timestamp: new Date().toISOString()
  };
};

/**
 * Request credit limit increase
 * @param {number} requestedLimit - Requested credit limit
 * @returns {Promise<Object>} Limit increase request confirmation
 */
export const requestLimitIncrease = async (requestedLimit) => {
  await simulateDelay(2000);
  
  const isEligible = mockUserData.cardStatus === "ACTIVE" && 
                     mockUserData.outstanding < mockUserData.creditLimit * 0.5;
  
  if (isEligible) {
    return {
      success: true,
      message: "Your credit limit increase request has been submitted successfully.",
      requestDetails: {
        currentLimit: mockUserData.creditLimit,
        requestedLimit: requestedLimit,
        requestId: generateRefId("CLR"),
        status: "Under Review",
        expectedDecision: "3-5 business days",
        requiredDocuments: ["Latest salary slip", "Bank statement (last 3 months)"],
        submittedDate: new Date().toISOString().split('T')[0]
      },
      nextSteps: [
        "Upload required documents in app",
        "Await approval notification",
        "Decision communicated via SMS and email"
      ],
      timestamp: new Date().toISOString()
    };
  } else {
    return {
      success: false,
      message: "You are not eligible for credit limit increase at this time.",
      reasons: [
        "Outstanding balance is high",
        "Insufficient payment history",
        "Recent limit increase (within 6 months)"
      ],
      nextEligibilityDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      recommendations: [
        "Clear outstanding dues",
        "Maintain timely payments for 6 months",
        "Increase card usage gradually"
      ],
      timestamp: new Date().toISOString()
    };
  }
};

/**
 * Get reward points balance and details
 * @returns {Promise<Object>} Reward points information
 */
export const getRewardPoints = async () => {
  await simulateDelay(800);
  
  return {
    success: true,
    rewards: {
      totalPoints: mockUserData.rewardPoints,
      pointsValue: mockUserData.rewardPoints * 0.25,
      expiringPoints: 150,
      expiryDate: "2025-03-31",
      tier: "Silver",
      nextTier: "Gold",
      pointsToNextTier: 750,
      earnRate: "1 point per ₹100 spent",
      redemptionOptions: [
        { type: "Statement Credit", minPoints: 500, value: "₹125" },
        { type: "Gift Vouchers", minPoints: 1000, value: "₹250" },
        { type: "Shopping", minPoints: 1000, value: "₹250" },
        { type: "Travel Bookings", minPoints: 2000, value: "₹500" }
      ],
      recentEarnings: [
        { date: "2024-12-05", merchant: "Amazon", points: 25, amount: 2499 },
        { date: "2024-12-03", merchant: "Shell", points: 30, amount: 3000 }
      ]
    },
    timestamp: new Date().toISOString()
  };
};

/**
 * Download statement
 * @param {string} month - Month for statement (YYYY-MM)
 * @returns {Promise<Object>} Statement download link
 */
export const downloadStatement = async (month) => {
  await simulateDelay(1500);
  
  return {
    success: true,
    message: "Statement generated successfully",
    statement: {
      month: month,
      statementDate: `${month}-01`,
      dueDate: `${month}-20`,
      totalTransactions: 25,
      totalSpent: 45780,
      paymentsReceived: 42000,
      closingBalance: 15000,
      minDue: 750,
      downloadUrl: `https://statements.cardname.com/${month}/${mockUserData.userId}.pdf`,
      password: "Last 4 digits of card + DOB (DDMMYYYY)",
      fileSize: "245 KB",
      validTill: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    timestamp: new Date().toISOString()
  };
};

/**
 * Enable/Disable international transactions
 * @param {boolean} enable - Enable or disable
 * @param {number} dailyLimit - Daily transaction limit in USD
 * @returns {Promise<Object>} Configuration confirmation
 */
export const toggleInternationalTransactions = async (enable, dailyLimit = 500) => {
  await simulateDelay(1000);
  
  return {
    success: true,
    message: enable 
      ? "International transactions enabled successfully" 
      : "International transactions disabled",
    settings: {
      internationalEnabled: enable,
      dailyLimit: enable ? dailyLimit : 0,
      monthlyLimit: enable ? dailyLimit * 10 : 0,
      markupFee: "3.5%",
      effectiveFrom: new Date().toISOString(),
      autoDisable: enable ? "After 30 days" : null,
      allowedRegions: enable ? ["All countries"] : []
    },
    timestamp: new Date().toISOString()
  };
};

/**
 * Report card lost/stolen and request replacement
 * @param {string} reason - Reason for replacement
 * @returns {Promise<Object>} Replacement request confirmation
 */
export const requestReplacement = async (reason = "Lost") => {
  await simulateDelay(1500);
  
  // Auto-block the card
  const blockResult = await blockCard();
  
  return {
    success: true,
    message: "Card blocked and replacement requested successfully",
    replacementDetails: {
      reason: reason,
      requestId: generateRefId("REP"),
      oldCardNumber: mockUserData.cardNumber,
      newCardNumber: "**** **** **** " + Math.floor(1000 + Math.random() * 9000),
      dispatchDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      estimatedDelivery: "7-10 business days",
      deliveryAddress: "Registered address on file",
      trackingAvailable: true,
      charges: 100,
      chargesWaived: reason === "Damaged" || reason === "Fraudulent",
      pinRequired: true
    },
    blockDetails: blockResult,
    timestamp: new Date().toISOString()
  };
};

// Export all APIs
const mockAPIs = {
  checkBalance,
  blockCard,
  unblockCard,
  getRecentTransactions,
  getTransactionDetails,
  convertToEMI,
  raiseDispute,
  makePayment,
  setupAutopay,
  requestLimitIncrease,
  getRewardPoints,
  downloadStatement,
  toggleInternationalTransactions,
  requestReplacement
};

export default mockAPIs;