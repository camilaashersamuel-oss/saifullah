// script.js
document.addEventListener("alpine:init", () => {
    Alpine.data("pkrSystem", () => ({
        // ===== STATE =====
        activeTab: "dashboard",
        adminWallet: 12500,
        user: { id: "PKR_7782", name: "Rana Saifullah" },
        wallet: {
            totalBalance: 75200,
            directReferralIncome: 12400,
            passiveIncome: 5600,
            highInvestmentReward: 3000,
            levelCompletionReward: 1000,
        },
        formData: { name: "", email: "", country: "Pakistan", amount: 500, refId: "" },
        network: {
            l1: [
                { name: "Usman R.", children: [{ name: "Kashif M.", children: [{ name: "Ali K.", children: [] }] }] },
                { name: "Fatima A.", children: [] },
                { name: "Zain B.", children: [] },
            ],
            l2: [],
            l3: [],
        },
        rewardRules: [
            { range: "500 – 999", bonus: "2% Yield" },
            { range: "1k – 1.9k", bonus: "5% Yield" },
            { range: "2k – 4.9k", bonus: "8% Yield" },
            { range: "5k+", bonus: "12% Yield" },
        ],
        menu: [
            { id: "dashboard", name: "Dashboard", icon: "fas fa-chart-pie" },
            { id: "join", name: "Investment", icon: "fas fa-shield-heart" },
            { id: "tree", name: "Network", icon: "fas fa-project-diagram" },
            { id: "contact", name: "Support", icon: "fas fa-headset" },
        ],

        // ===== METHODS =====
        formatCurrency(num) {
            return num.toLocaleString("en-IN");
        },

        formatKey(str) {
            // Convert camelCase or PascalCase keys into spaced words
            return str.replace(/([A-Z])/g, " $1").trim();
        },

        processJoin() {
            const amt = this.formData.amount;
            if (amt < 500) {
                alert("⚠️ Minimum deposit is Rs. 500");
                return;
            }
            const commission = amt * 0.1; // 10% system commission
            this.adminWallet += commission;
            alert(
                `✅ NODE ACTIVATED!\nSystem Commission of Rs. ${this.formatCurrency(
                    commission
                )} processed.\nWelcome to Centurion Network!`
            );
            // Reset form
            this.formData = { name: "", email: "", country: "Pakistan", amount: 500, refId: "" };
            this.activeTab = "dashboard";
        },

        copyLink() {
            const link = "centurion-node.pk/ref/" + this.user.id;
            navigator.clipboard.writeText(link);
            alert("📋 Referral link copied to clipboard!");
        },
    }));
});