# 🤖 GenAI Credit Card Assistant

An AI-powered customer service chatbot for credit card queries and actionable requests. Built as a Product Manager Intern assignment for FPL Technologies (OneCard).

![Demo](https://img.shields.io/badge/Status-Active-success)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Overview

This chatbot serves credit card customers by handling:
- 💳 **Account & Onboarding** - Activation, login, profile updates
- 🚚 **Card Delivery** - Tracking, address changes, non-delivery issues
- 💰 **Transaction & EMI** - History, disputes, EMI conversions
- 📄 **Bill & Statement** - Download, billing cycle, disputes
- 💸 **Repayments** - Payment methods, autopay, advance payments
- 🚨 **Collections** - Overdue assistance, waivers, settlements

## ✨ Features

### Dual Interface
- **💬 Chat Mode** - Text-based conversation
- **🎤 Voice Mode** - Speech input support

### Intelligent Capabilities
- **Information Retrieval** - Answers from comprehensive knowledge base
- **Action Execution** - Performs tasks via mock API calls
- **Quick Actions** - One-click shortcuts for common queries
- **Context Awareness** - Maintains conversation history

### Technical Highlights
- Multi-channel ready (Web, Mobile, WhatsApp, RCS)
- Responsive design for all devices
- Real-time processing
- Extensible architecture

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/credit-card-assistant.git

# Navigate to project directory
cd credit-card-assistant

# Install dependencies
npm install

# Start development server
npm start
```

The application will open at `http://localhost:3000`

## 📁 Project Structure

```
credit-card-assistant/
├── README.md                 # This file
├── package.json             # Dependencies and scripts
├── public/                  # Static files
├── src/
│   ├── components/          # React components
│   │   ├── ChatInterface.jsx      # Chat UI component
│   │   ├── VoiceInterface.jsx     # Voice UI component
│   │   └── KnowledgeBase.js       # Knowledge base data
│   ├── api/
│   │   └── mockAPIs.js           # Mock API functions
│   ├── utils/
│   │   └── responseGenerator.js  # AI response logic
│   └── App.jsx              # Main application component
├── docs/
│   ├── architecture.md      # System architecture documentation
│   └── api-documentation.md # API documentation
└── demo/
    └── walkthrough-video.md # Demo video links and script
```

## 🎯 Usage Examples

### Check Balance
```
User: "What's my current balance?"
Bot: Displays credit limit, available credit, outstanding, and due date
```

### Block Card
```
User: "I lost my card, please block it"
Bot: Blocks card and provides replacement reference ID
```

### Convert to EMI
```
User: "Convert my last purchase to EMI"
Bot: Converts transaction to installments with terms
```

## 🏗️ Architecture

The system follows a layered architecture:

1. **Interface Layer** - Multi-channel frontend (Web, Mobile, WhatsApp)
2. **Orchestration Layer** - API Gateway, Session Management
3. **AI Processing Layer** - Intent classification, NLP, Response generation
4. **Business Logic Layer** - Knowledge base, Action executor
5. **Data Layer** - User data, conversation logs, vector database

See [docs/architecture.md](docs/architecture.md) for detailed architecture diagram.

## 🔌 API Integration

### Mock APIs Included
- `checkBalance()` - Retrieve account balance
- `blockCard()` - Block lost/stolen card
- `getRecentTransactions()` - Fetch transaction history
- `convertToEMI()` - Convert purchase to EMI
- `raiseDispute()` - File transaction dispute

See [docs/api-documentation.md](docs/api-documentation.md) for complete API reference.

## 🤖 AI Co-Pilot Usage

This project was accelerated using AI tools:

- **Claude AI** - Architecture design, code generation, documentation
- **GitHub Copilot** - Code completion and suggestions
- **ChatGPT** - Knowledge base content creation

**Time Saved**: ~15 hours of development time

**Key Accelerations**:
- Rapid UI prototyping
- Knowledge base structuring
- Mock API generation
- Documentation writing

## 🎥 Demo Video

[Link to Walkthrough Video](demo/walkthrough-video.md)

Watch a 10-minute demonstration covering:
- Problem statement and solution approach
- Architecture walkthrough
- Live demo of chat and voice features
- Technical implementation details
- AI co-pilot usage report

## 🛠️ Technologies Used

### Frontend
- React 18.2
- Tailwind CSS
- Lucide Icons

### AI/NLP (Production-Ready)
- Claude API / OpenAI GPT
- Langchain for LLM orchestration
- Vector database (Pinecone/Weaviate)

### Backend (For Production)
- Node.js with Express
- PostgreSQL database
- Redis for caching

### Communication
- Web Speech API for voice
- Twilio for telephony
- WhatsApp Business API
- RCS Business Messaging

## 📈 Future Enhancements

- [ ] Multi-language support (Hindi, Tamil, etc.)
- [ ] Sentiment analysis for better responses
- [ ] Integration with real banking APIs
- [ ] Advanced analytics dashboard
- [ ] User authentication and authorization
- [ ] Conversation history persistence
- [ ] Push notifications
- [ ] Video call support for complex queries

## 🤝 Contributing

This is a placement project, but suggestions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- FPL Technologies (OneCard) for the assignment
- Anthropic's Claude for AI assistance
- React and open-source community

## 📞 Support

For questions or issues, please:
1. Check the [docs](docs/) folder
2. Open an issue on GitHub
3. Contact via email

---

**Built with ❤️ for FPL Technologies Product Manager Intern Assignment**