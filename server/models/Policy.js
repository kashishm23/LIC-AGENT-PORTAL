const mongoose = require("mongoose");

const policySchema = new mongoose.Schema(
{
    policyHolderName: {
        type: String,
        required: true
    },

    policyNumber: {
        type: String,
        required: true,
        unique: true
    },

    plan: {
        type: String,
        required: true
    },

    policyTerm: {
        type: Number,
        required: true
    },

    premiumDueDate: {
        type: Date,
        required: true
    },

    uin: {
        type: String,
        required: true
    },

    basicSumAssured: {
        type: Number,
        required: true
    },

    commencementDate: {
        type: Date,
        required: true
    },

    totalInstallmentPremium: {
        type: Number,
        required: true
    },

    lastPremiumDueDate: {
        type: Date,
        required: true
    },

    premiumMode: {
        type: String,
        enum: ["Monthly", "Quarterly", "Half-Yearly", "Yearly"],
        required: true
    },

    maturityDate: {
        type: Date,
        required: true
    }

},
{
    timestamps: true
}
);

module.exports = mongoose.model("Policy", policySchema);