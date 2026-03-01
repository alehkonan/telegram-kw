export type ResponseData<Result> =
	| {
			ok: true;
			result: Result;
	  }
	| {
			ok: false;
			description: string;
			error_code?: number;
			parameters?: ResponseParameters;
	  };

export type ResponseParameters = {
	/** The group has been migrated to a supergroup with the specified identifier */
	migrate_to_chat_id?: number;
	/** In case of exceeding flood control, the number of seconds left to wait before the request can be repeated */
	retry_after?: number;
};

export type SendMessageParams = {
	/** Unique identifier for the target chat or username of the target channel (in the format `@channelusername`) */
	chat_id: string | number;
	/** Text of the message to be sent, 1-4096 characters after entities parsing */
	text: string;
	/** A JSON-serialized list of special entities that appear in message text */
	entities?: MessageEntity[];
	/** Sends the message silently. Users will receive a notification with no sound */
	disable_notification?: boolean;
	/** Protects the contents of the sent message from forwarding and saving */
	protect_content?: boolean;
	/** Unique identifier of the message effect to be added to the message; for private chats only */
	message_effect_id?: string;
	/** Additional interface options. A JSON-serialized object for an inline keyboard, custom reply keyboard, instructions to remove a reply keyboard or to force a reply from the user */
	reply_markup?:
		| InlineKeyboardMarkup
		| ReplyKeyboardMarkup
		| ReplyKeyboardRemove
		| ForceReply;
};

export type Update = {
	update_id: number;
	message?: Message;
	/** New version of a message that is known to the bot and was edited */
	edited_message?: Message;
	inline_query?: InlineQuery;
	callback_query?: CallbackQuery;
	poll_answer?: PollAnswer;
};

export type UpdateType =
	| "message"
	| "edited_channel_post"
	| "callback_query"
	| "chat_member"
	| "message_reaction"
	| "message_reaction_count";

export type GetUpdatesParams = {
	/** Identifier of the first update to be returned. Must be greater by one than the highest among the identifiers of previously received updates */
	offset?: number;
	/**
	 * Limits the number of updates to be retrieved. Values between 1-100 are accepted
	 * @default 100
	 */
	limit?: number;
	/**
	 * Timeout in seconds for long polling
	 * @default 0
	 */
	timeout?: number;
	allowed_updates?: UpdateType[];
};

export type Message = {
	/** Unique message identifier inside this chat */
	message_id: number;
	/** Unique identifier of a message thread or forum topic to which the message belongs */
	message_thread_id?: number;
	direct_messages_topic?: DirectMessagesTopic;
	/**Sender of the message; may be empty for messages sent to channels */
	from?: User;
	/** Sender of the message when sent on behalf of a chat */
	sender_chat?: Chat;
	/** Date the message was sent in Unix time */
	date: number;
	/** Chat the message belongs to */
	chat: Chat;
	/** For replies in the same chat and message thread, the original message */
	reply_to_message?: Message;
	/** Date the message was last edited in Unix time */
	edit_date?: number;
	/** True, if the message can't be forwarded */
	has_protected_content?: true;
	/** For text messages, the actual UTF-8 text of the message */
	text?: string;
	/** For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text */
	entities?: MessageEntity[];
	audio?: Audio;
	document?: Document;
	photo?: PhotoSize[];
	video?: Video;
	voice?: Voice;
};

export type InaccessibleMessage = {
	message_id: number;
	/** Chat the message belonged to */
	chat: Chat;
	/** Always 0. The field can be used to differentiate regular and inaccessible messages */
	date: number;
};

export type InlineQuery = {
	id: string;
	from: User;
	/** Text of the query (up to 256 characters) */
	query: string;
	/** Offset of the results to be returned, can be controlled by the bot */
	offset: string;
	/** Type of the chat from which the inline query was sent */
	chat_type?: "sender" | "private" | "group" | "supergroup" | "channel";
	location?: Location;
};

export type CallbackQuery = {
	id: string;
	from: User;
	message?: Message | InaccessibleMessage;
	/** Identifier of the message sent via the bot in inline mode, that originated the query */
	inline_message_id?: string;
	/** Data associated with the callback button */
	data?: string;
};

export type DirectMessagesTopic = {
	topic_id: number;
	user?: User;
};

export type MessageEntity = {
	type:
		| "mention"
		| "hashtag"
		| "cashtag"
		| "bot_command"
		| "url"
		| "email"
		| "phone_number"
		| "bold"
		| "italic"
		| "underline"
		| "strikethrough"
		| "spoiler"
		| "blockquote"
		| "expandable_blockquote"
		| "code"
		| "pre"
		| "text_link"
		| "text_mention"
		| "custom_emoji";
	/** Offset in UTF-16 code units to the start of the entity */
	offset: number;
	/** Length of the entity in UTF-16 code units */
	length: number;
	/** For `text_link` only, URL that will be opened after user taps on the text */
	url?: string;
	/** For `text_mention` only, the mentioned user */
	user?: User;
	/** For `pre` only, the programming language of the entity text */
	language?: string;
};

export type User = {
	id: number;
	is_bot: boolean;
	first_name: string;
	last_name?: string;
	username?: string;
	/** IETF language tag of the user's language */
	language_code?: string;
	is_premium?: boolean;
};

export type Chat = {
	id: number;
	type: "private" | "group" | "supergroup" | "channel";
	/** Title, for supergroups, channels and group chats */
	title?: string;
	/** Username, for private chats, supergroups and channels if available */
	username?: string;
	/** First name of the other party in a private chat */
	first_name?: string;
	/** Last name of the other party in a private chat */
	last_name?: string;
	/** True, if the supergroup chat is a forum (has topics enabled) */
	is_forum?: true;
	/** True, if the chat is the direct messages chat of a channel */
	is_direct_messages?: true;
};

export type Audio = {
	/** Identifier for this file, which can be used to download or reuse the file */
	file_id: string;
	/** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file */
	file_unique_id: string;
	/** Duration of the audio in seconds as defined by the sender */
	duration: number;
	file_name?: string;
	mime_type?: string;
	/** File size in bytes */
	file_size?: bigint;
};

export type Document = {
	/** Identifier for this file, which can be used to download or reuse the file */
	file_id: string;
	/** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file */
	file_unique_id: string;
	file_name?: string;
	mime_type?: string;
	/** File size in bytes */
	file_size?: bigint;
};

export type PhotoSize = {
	/** Identifier for this file, which can be used to download or reuse the file */
	file_id: string;
	/** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file */
	file_unique_id: string;
	width: number;
	height: number;
	/** File size in bytes */
	file_size?: number;
};

export type Video = {
	/** Identifier for this file, which can be used to download or reuse the file */
	file_id: string;
	/** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file */
	file_unique_id: string;
	width: number;
	height: number;
	/** Duration of the video in seconds as defined by the sender */
	duration: number;
	file_name?: string;
	mime_type?: string;
	/** File size in bytes */
	file_size?: bigint;
};

export type Voice = {
	/** Identifier for this file, which can be used to download or reuse the file */
	file_id: string;
	/** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file */
	file_unique_id: string;
	/** Duration of the audio in seconds as defined by the sender */
	duration: number;
	mime_type?: string;
	/** File size in bytes */
	file_size?: bigint;
};

export type Location = {
	latitude: number;
	longitude: number;
	/** The radius of uncertainty for the location, measured in meters; 0-1500 */
	horizontal_accuracy?: number;
	/** Time relative to the message sending date, during which the location can be updated; in seconds */
	live_period?: number;
	/** The direction in which user is moving, in degrees; 1-360. For active live locations only */
	heading?: number;
	/** The maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only */
	proximity_alert_radius?: number;
};

export type PollAnswer = {
	poll_id: string;
	/** The chat that changed the answer to the poll, if the voter is anonymous */
	voter_chat?: Chat;
	/** The user that changed the answer to the poll, if the voter isn't anonymous */
	user?: User;
	/** 0-based identifiers of chosen answer options. May be empty if the vote was retracted */
	option_ids: number[];
};

export type InlineKeyboardMarkup = {
	/** Array of button rows, each represented by an Array of InlineKeyboardButton objects */
	inline_keyboard: InlineKeyboardButton[][];
};

type ButtonStyle = "danger" | "success" | "primary";

export type InlineKeyboardButton = {
	/** Label text on the button */
	text: string;
	/** If omitted, then an app-specific style is used */
	style?: ButtonStyle;
} & (
	| {
			/**HTTP or tg:// URL to be opened when the button is pressed */
			url: string;
	  }
	| {
			/** Data to be sent in a callback query to the bot when the button is pressed, 1-64 bytes */
			callback_data: string;
	  }
);

type ReplyKeyboardMarkup = {
	keyboard: KeyboardButton[][];
	/**
	 * Requests clients to always show the keyboard when the regular keyboard is hidden
	 * @default false the custom keyboard can be hidden and opened with a keyboard icon
	 */
	is_persistent?: boolean;
	/**
	 * Requests clients to resize the keyboard vertically for optimal fit
	 * @default false the custom keyboard is always of the same height as the app's standard keyboard
	 */
	resize_keyboard?: boolean;
	/**
	 * Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat - the user can press a special button in the input field to see the custom keyboard again
	 * @default false
	 */
	one_time_keyboard?: boolean;
	/** The placeholder to be shown in the input field when the keyboard is active; 1-64 characters */
	input_field_placeholder?: string;
};

type KeyboardButton =
	| string
	| {
			text: string;
			/** If omitted, then an app-specific style is used */
			style?: ButtonStyle;
			/** If True, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only */
			request_contact?: boolean;
			/** If True, the user's current location will be sent when the button is pressed. Available in private chats only */
			request_location?: boolean;
	  };

type ReplyKeyboardRemove = {
	/** Requests clients to remove the custom keyboard (user will not be able to summon this keyboard */
	remove_keyboard: true;
	selective: boolean;
};

type ForceReply = {
	/** Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply' */
	force_reply: true;
	/** The placeholder to be shown in the input field when the reply is active; 1-64 characters */
	input_field_placeholder?: string;
	selective?: boolean;
};
