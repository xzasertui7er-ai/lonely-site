const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

const WEBHOOK = "https://discord.com/api/webhooks/1586186286115328093/gq04KdBy_G4Uix9uDjtoz2nS2nXS8m1iP4jT7XYqJkzqZbMhQ2QcX2UJsc5wftEIGKpv";
const AVATAR = "https://discordapp.com";

app.get("/ping", (req, res) => res.send("OK"));

let visits = 0;
app.get("/", (req, res) => {
    visits++;
    fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: "زيارات الموقع | LONELY",
            embeds: [{
                title: "👀 زيارة جديدة للموقع",
                description: `إجمالي الزيارات: **${visits}**`,
                color: 9520895,
                timestamp: new Date().toISOString()
            }]
        })
    }).catch(() => {});

    res.render("index", {
        streamer: {
            name: "LONELY",
            bio: "حيّاك، اعتبر المكان مكانك.💜",
            avatar: AVATAR,
            isLive: false,
            liveUrl: "https://www.twitch.tv/lonely2o",
            paypalUrl: "https://paypal.me",
            socials: [
                { name: "Twitch", icon: "fa-brands fa-twitch", url: "https://www.twitch.tv/lonely2o", color: "#9146FF" },
                { name: "Discord", icon: "fa-brands fa-discord", url: "https://discord.gg/yFrucRXZ2", color: "#5865F2" },
                { name: "TikTok", icon: "fa-brands fa-tiktok", url: "https://www.tiktok.com/@lonely20.0", color: "#00f2fe" }
            ]
        }
    });
});

app.post("/send-msg", async (req, res) => {
    const { sender, message } = req.body;
    if (!message || !message.trim()) return res.status(400).json({ ok: false });
    try {
        const r = await fetch(WEBHOOK, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: "رسائل المتابعين | LONELY",
                embeds: [{
                    title: "📩 رسالة جديدة من الموقع",
                    color: 9520895,
                    fields: [
                        { name: "👤 المرسل", value: sender?.trim() || "متابع مجهول", inline: true },
                        { name: "💬 الرسالة", value: message.trim() }
                    ],
                    timestamp: new Date().toISOString()
                }]
            })
        });
        res.json({ ok: r.ok });
    } catch {
        res.status(500).json({ ok: false });
    }
});

app.listen(process.env.PORT || 3000, () => console.log("Running"));
