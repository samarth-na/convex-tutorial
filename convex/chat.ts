// import { v } from 'convex/values';
import { mutation /* query */ } from "./_generated/server";

export const sendMessage = mutation({
	args: {},
	handler: async (ctx) => {
		const messages = ctx.db.query("messages").order("desc").take(50);
		return messages.reverse();
	},
});
