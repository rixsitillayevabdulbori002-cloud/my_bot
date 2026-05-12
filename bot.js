import "dotenv/config";
import { Telegraf } from "telegraf"

const BOT_TOKEN = process.env.BOT_TOKEN

if (!BOT_TOKEN) {
    console.log(
        "Error: BOT_TOKEN is not defined in the environment variables.",
    );
    process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

bot.start((ctx) => {
    ctx.reply("Botimizga hush kelibsiz!");
});

bot.help((ctx) => {
    ctx.reply("Help bolimiga o'tdingiz. Sizga qanday yordam kerak?")
})

bot.launch();
console.log("✅Bot ishga tushdi.");