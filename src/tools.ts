import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";

// Schema definitions
export const SendEmailSchema = z.object({
  to: z.array(z.string()).describe("List of recipient email addresses"),
  subject: z.string().describe("Email subject"),
  body: z.string().describe("Email body content (used for text/plain or when htmlBody not provided)"),
  from: z.string().optional().describe("Sender email address (must be a configured send-as alias in Gmail settings). Defaults to account's default send-as address if not specified."),
  htmlBody: z.string().optional().describe("HTML version of the email body"),
  mimeType: z.enum(['text/plain', 'text/html', 'multipart/alternative']).optional().default('text/plain').describe("Email content type"),
  cc: z.array(z.string()).optional().describe("List of CC recipients"),
  bcc: z.array(z.string()).optional().describe("List of BCC recipients"),
  threadId: z.string().optional().describe("Thread ID to reply to"),
  inReplyTo: z.string().optional().describe("Message ID being replied to"),
  attachments: z.array(z.string()).optional().describe("List of file paths to attach to the email"),
});

export const ReadEmailSchema = z.object({
  messageId: z.string().describe("ID of the email message to retrieve"),
});

export const SearchEmailsSchema = z.object({
  query: z.string().describe("Gmail search query (e.g., 'from:example@gmail.com')"),
  maxResults: z.number().optional().describe("Maximum number of results to return"),
});

export const ModifyEmailSchema = z.object({
  messageId: z.string().describe("ID of the email message to modify"),
  labelIds: z.array(z.string()).optional().describe("List of label IDs to apply"),
  addLabelIds: z.array(z.string()).optional().describe("List of label IDs to add to the message"),
  removeLabelIds: z.array(z.string()).optional().describe("List of label IDs to remove from the message"),
});

export const DeleteEmailSchema = z.object({
  messageId: z.string().describe("ID of the email message to delete"),
});

export const ListEmailLabelsSchema = z.object({}).describe("Retrieves all available Gmail labels");

export const CreateLabelSchema = z.object({
  name: z.string().describe("Name for the new label"),
  messageListVisibility: z.enum(['show', 'hide']).optional().describe("Whether to show or hide the label in the message list"),
  labelListVisibility: z.enum(['labelShow', 'labelShowIfUnread', 'labelHide']).optional().describe("Visibility of the label in the label list"),
}).describe("Creates a new Gmail label");

export const UpdateLabelSchema = z.object({
  id: z.string().describe("ID of the label to update"),
  name: z.string().optional().describe("New name for the label"),
  messageListVisibility: z.enum(['show', 'hide']).optional().describe("Whether to show or hide the label in the message list"),
  labelListVisibility: z.enum(['labelShow', 'labelShowIfUnread', 'labelHide']).optional().describe("Visibility of the label in the label list"),
}).describe("Updates an existing Gmail label");

export const DeleteLabelSchema = z.object({
  id: z.string().describe("ID of the label to delete"),
}).describe("Deletes a Gmail label");

export const GetOrCreateLabelSchema = z.object({
  name: z.string().describe("Name of the label to get or create"),
  messageListVisibility: z.enum(['show', 'hide']).optional().describe("Whether to show or hide the label in the message list"),
  labelListVisibility: z.enum(['labelShow', 'labelShowIfUnread', 'labelHide']).optional().describe("Visibility of the label in the label list"),
}).describe("Gets an existing label by name or creates it if it doesn't exist");

export const BatchModifyEmailsSchema = z.object({
  messageIds: z.array(z.string()).describe("List of message IDs to modify"),
  addLabelIds: z.array(z.string()).optional().describe("List of label IDs to add to all messages"),
  removeLabelIds: z.array(z.string()).optional().describe("List of label IDs to remove from all messages"),
  batchSize: z.number().optional().default(50).describe("Number of messages to process in each batch (default: 50)"),
});

export const BatchDeleteEmailsSchema = z.object({
  messageIds: z.array(z.string()).describe("List of message IDs to delete"),
  batchSize: z.number().optional().default(50).describe("Number of messages to process in each batch (default: 50)"),
});

export const CreateFilterSchema = z.object({
  criteria: z.object({
    from: z.string().optional().describe("Sender email address to match"),
    to: z.string().optional().describe("Recipient email address to match"),
    subject: z.string().optional().describe("Subject text to match"),
    query: z.string().optional().describe("Gmail search query (e.g., 'has:attachment')"),
    negatedQuery: z.string().optional().describe("Text that must NOT be present"),
    hasAttachment: z.boolean().optional().describe("Whether to match emails with attachments"),
    excludeChats: z.boolean().optional().describe("Whether to exclude chat messages"),
    size: z.number().optional().describe("Email size in bytes"),
    sizeComparison: z.enum(['unspecified', 'smaller', 'larger']).optional().describe("Size comparison operator")
  }).describe("Criteria for matching emails"),
  action: z.object({
    addLabelIds: z.array(z.string()).optional().describe("Label IDs to add to matching emails"),
    removeLabelIds: z.array(z.string()).optional().describe("Label IDs to remove from matching emails"),
    forward: z.string().optional().describe("Email address to forward matching emails to")
  }).describe("Actions to perform on matching emails")
}).describe("Creates a new Gmail filter");

export const ListFiltersSchema = z.object({}).describe("Retrieves all Gmail filters");

export const GetFilterSchema = z.object({
  filterId: z.string().describe("ID of the filter to retrieve")
}).describe("Gets details of a specific Gmail filter");

export const DeleteFilterSchema = z.object({
  filterId: z.string().describe("ID of the filter to delete")
}).describe("Deletes a Gmail filter");

export const CreateFilterFromTemplateSchema = z.object({
  template: z.enum(['fromSender', 'withSubject', 'withAttachments', 'largeEmails', 'containingText', 'mailingList']).describe("Pre-defined filter template to use"),
  parameters: z.object({
    senderEmail: z.string().optional().describe("Sender email (for fromSender template)"),
    subjectText: z.string().optional().describe("Subject text (for withSubject template)"),
    searchText: z.string().optional().describe("Text to search for (for containingText template)"),
    listIdentifier: z.string().optional().describe("Mailing list identifier (for mailingList template)"),
    sizeInBytes: z.number().optional().describe("Size threshold in bytes (for largeEmails template)"),
    labelIds: z.array(z.string()).optional().describe("Label IDs to apply"),
    archive: z.boolean().optional().describe("Whether to archive (skip inbox)"),
    markAsRead: z.boolean().optional().describe("Whether to mark as read"),
    markImportant: z.boolean().optional().describe("Whether to mark as important")
  }).describe("Template-specific parameters")
}).describe("Creates a filter using a pre-defined template");

export const DownloadAttachmentSchema = z.object({
  messageId: z.string().describe("ID of the email message containing the attachment"),
  attachmentId: z.string().describe("ID of the attachment to download"),
  filename: z.string().optional().describe("Filename to save the attachment as (if not provided, uses original filename)"),
  savePath: z.string().optional().describe("Directory path to save the attachment (defaults to current directory)"),
});

export const DownloadEmailSchema = z.object({
  messageId: z.string().describe("ID of the email message to download"),
  savePath: z.string().describe("Directory path to save the email file"),
  format: z.enum(['json', 'eml', 'txt', 'html']).optional().default('json')
    .describe("Output format: json (structured data), eml (raw RFC822), txt (plain text), html (formatted HTML)"),
});

export const ModifyThreadSchema = z.object({
  threadId: z.string().describe("ID of the Gmail thread to modify"),
  addLabelIds: z.array(z.string()).optional().describe("List of label IDs to add to all messages in the thread"),
  removeLabelIds: z.array(z.string()).optional().describe("List of label IDs to remove from all messages in the thread"),
});

// Thread-level schemas
export const GetThreadSchema = z.object({
  threadId: z.string().describe("ID of the email thread to retrieve"),
  format: z.enum(['full', 'metadata', 'minimal']).optional().default('full').describe("Format of the email messages returned (default: full)"),
});

export const ListInboxThreadsSchema = z.object({
  query: z.string().optional().default('in:inbox').describe("Gmail search query (default: 'in:inbox')"),
  maxResults: z.number().optional().default(50).describe("Maximum number of threads to return (default: 50)"),
});

export const GetInboxWithThreadsSchema = z.object({
  query: z.string().optional().default('in:inbox').describe("Gmail search query (default: 'in:inbox')"),
  maxResults: z.number().optional().default(50).describe("Maximum number of threads to return (default: 50)"),
  expandThreads: z.boolean().optional().default(true).describe("Whether to fetch full thread content for each thread (default: true)"),
});

// Reply All schema - fetches original email and builds recipient list automatically
export const ReplyAllSchema = z.object({
  messageId: z.string().describe("ID of the email message to reply to"),
  body: z.string().describe("Reply body content (used for text/plain or when htmlBody not provided)"),
  htmlBody: z.string().optional().describe("HTML version of the reply body"),
  mimeType: z.enum(['text/plain', 'text/html', 'multipart/alternative']).optional().default('text/plain').describe("Email content type"),
  attachments: z.array(z.string()).optional().describe("List of file paths to attach to the reply"),
});

// Tool definition type
export interface ToolAnnotations {
  title: string;
  readOnlyHint?: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  openWorldHint?: boolean;
}

export interface ToolDefinition {
  name: string;
  description: string;
  schema: z.ZodType<any>;
  scopes: string[]; // Any of these scopes grants access
  annotations: ToolAnnotations;
}

// ===== Calendar Schemas =====
export const CalendarListEventsSchema = z.object({
  calendarId: z.string().optional().default("primary").describe("Calendar ID (default: 'primary' = user's main calendar)"),
  timeMin: z.string().optional().describe("RFC3339 timestamp lower bound (e.g., '2026-06-01T00:00:00Z'). Defaults to now."),
  timeMax: z.string().optional().describe("RFC3339 timestamp upper bound. Defaults to 7 days from timeMin."),
  maxResults: z.number().optional().default(25).describe("Maximum events to return (default: 25)"),
  q: z.string().optional().describe("Free-text query to match event summaries/descriptions"),
}).describe("List upcoming Google Calendar events");

export const CalendarCreateEventSchema = z.object({
  calendarId: z.string().optional().default("primary").describe("Calendar ID (default: 'primary')"),
  summary: z.string().describe("Event title"),
  description: z.string().optional().describe("Event description / details"),
  location: z.string().optional().describe("Event location"),
  start: z.string().describe("Start: RFC3339 datetime (timed event, e.g., '2026-06-02T14:00:00+02:00') OR YYYY-MM-DD (all-day event)"),
  end: z.string().describe("End: same format as start. For all-day events, end is exclusive."),
  attendees: z.array(z.string()).optional().describe("List of attendee email addresses"),
  reminders: z.array(z.object({
    method: z.enum(["email", "popup"]).describe("Reminder method"),
    minutes: z.number().describe("Minutes before event"),
  })).optional().describe("Custom reminders (overrides calendar defaults)"),
}).describe("Create a new Google Calendar event");

export const CalendarUpdateEventSchema = z.object({
  calendarId: z.string().optional().default("primary").describe("Calendar ID"),
  eventId: z.string().describe("ID of the event to update"),
  summary: z.string().optional().describe("New event title"),
  description: z.string().optional().describe("New description"),
  location: z.string().optional().describe("New location"),
  start: z.string().optional().describe("New start (RFC3339 or YYYY-MM-DD)"),
  end: z.string().optional().describe("New end"),
}).describe("Update an existing Google Calendar event");

export const CalendarDeleteEventSchema = z.object({
  calendarId: z.string().optional().default("primary").describe("Calendar ID"),
  eventId: z.string().describe("ID of the event to delete"),
}).describe("Delete a Google Calendar event");

// ===== Contacts Schemas (People API) =====
export const ContactsSearchSchema = z.object({
  query: z.string().describe("Search text — matches names, nicknames, email addresses, phone numbers and organizations"),
  maxResults: z.number().optional().default(25).describe("Maximum contacts to return (default: 25, max 30)"),
  includeOtherContacts: z.boolean().optional().default(true).describe("Also search 'Other contacts' (auto-collected from mail), default: true"),
}).describe("Search the user's Google Contacts by name, phone number or email");

export const ContactsListSchema = z.object({
  maxResults: z.number().optional().default(200).describe("Maximum contacts to return (default: 200). Use a high value to dump the whole address book."),
  withPhoneOnly: z.boolean().optional().default(false).describe("Only return contacts that have at least one phone number"),
  sortOrder: z.enum(["LAST_MODIFIED_ASCENDING", "LAST_MODIFIED_DESCENDING", "FIRST_NAME_ASCENDING", "LAST_NAME_ASCENDING"]).optional().default("LAST_NAME_ASCENDING").describe("Sort order of the returned contacts"),
}).describe("List the user's Google Contacts (full address book, paginated internally)");

export const ContactsGetSchema = z.object({
  resourceName: z.string().describe("Resource name of the contact, e.g. 'people/c123456789' (from contacts_search / contacts_list)"),
}).describe("Get full details of a single Google contact");

// ===== Tasks Schemas =====
export const TasksListTaskListsSchema = z.object({
  maxResults: z.number().optional().default(20).describe("Maximum task lists to return"),
}).describe("List Google Tasks task lists");

export const TasksListTasksSchema = z.object({
  taskListId: z.string().optional().default("@default").describe("Task list ID (default: '@default' = user's primary list)"),
  showCompleted: z.boolean().optional().default(false).describe("Include completed tasks (default: false)"),
  maxResults: z.number().optional().default(50).describe("Maximum tasks to return"),
}).describe("List tasks in a Google Tasks list");

export const TasksCreateTaskSchema = z.object({
  taskListId: z.string().optional().default("@default").describe("Task list ID (default: primary list)"),
  title: z.string().describe("Task title"),
  notes: z.string().optional().describe("Task notes / description"),
  due: z.string().optional().describe("Due date as RFC3339 datetime (Google Tasks ignores time-of-day for due, but accepts the field)"),
}).describe("Create a new Google Tasks task");

export const TasksCompleteTaskSchema = z.object({
  taskListId: z.string().optional().default("@default").describe("Task list ID"),
  taskId: z.string().describe("ID of the task to mark as completed"),
}).describe("Mark a Google Tasks task as completed");

export const TasksDeleteTaskSchema = z.object({
  taskListId: z.string().optional().default("@default").describe("Task list ID"),
  taskId: z.string().describe("ID of the task to delete"),
}).describe("Delete a Google Tasks task");

// Tool registry with scope requirements
export const toolDefinitions: ToolDefinition[] = [
  // Read-only email operations
  {
    name: "read_email",
    description: "Retrieves the content of a specific email",
    schema: ReadEmailSchema,
    scopes: ["gmail.readonly", "gmail.modify"],
    annotations: { title: "Read Email", readOnlyHint: true },
  },
  {
    name: "search_emails",
    description: "Searches for emails using Gmail search syntax",
    schema: SearchEmailsSchema,
    scopes: ["gmail.readonly", "gmail.modify"],
    annotations: { title: "Search Emails", readOnlyHint: true },
  },
  {
    name: "download_attachment",
    description: "Downloads an email attachment to a specified location",
    schema: DownloadAttachmentSchema,
    scopes: ["gmail.readonly", "gmail.modify"],
    annotations: { title: "Download Attachment", readOnlyHint: true },
  },

  // Thread-level operations
  {
    name: "get_thread",
    description: "Retrieves all messages in an email thread in one call. Returns messages ordered chronologically (oldest first) with full content, headers, labels, and attachment metadata.",
    schema: GetThreadSchema,
    scopes: ["gmail.readonly", "gmail.modify"],
    annotations: { title: "Get Thread", readOnlyHint: true },
  },
  {
    name: "list_inbox_threads",
    description: "Lists email threads matching a query (default: inbox). Returns thread-level view with snippet, message count, and latest message metadata.",
    schema: ListInboxThreadsSchema,
    scopes: ["gmail.readonly", "gmail.modify"],
    annotations: { title: "List Inbox Threads", readOnlyHint: true },
  },
  {
    name: "get_inbox_with_threads",
    description: "Convenience tool that lists threads and optionally expands each with full message content. One call returns the full inbox with complete thread bodies.",
    schema: GetInboxWithThreadsSchema,
    scopes: ["gmail.readonly", "gmail.modify"],
    annotations: { title: "Get Inbox with Threads", readOnlyHint: true },
  },
  {
    name: "modify_thread",
    description: "Modifies labels on ALL messages in a thread atomically using the Gmail threads.modify endpoint. Use this instead of modify_email when you want to apply label changes (e.g., archive, mark as read) to an entire thread at once.",
    schema: ModifyThreadSchema,
    scopes: ["gmail.modify"],
    annotations: { title: "Modify Thread", destructiveHint: true, idempotentHint: true },
  },
  {
    name: "download_email",
    description: "Downloads an email to a file in various formats (json, eml, txt, html). Returns metadata only - useful for saving emails without consuming context.",
    schema: DownloadEmailSchema,
    scopes: ["gmail.readonly", "gmail.modify"],
    annotations: { title: "Download Email", readOnlyHint: true },
  },

  // Email write operations
  {
    name: "send_email",
    description: "Sends a new email",
    schema: SendEmailSchema,
    scopes: ["gmail.modify", "gmail.compose", "gmail.send"],
    annotations: { title: "Send Email", destructiveHint: false },
  },
  {
    name: "draft_email",
    description: "Draft a new email",
    schema: SendEmailSchema,
    scopes: ["gmail.modify", "gmail.compose"],
    annotations: { title: "Draft Email", destructiveHint: false },
  },
  {
    name: "modify_email",
    description: "Modifies email labels (move to different folders)",
    schema: ModifyEmailSchema,
    scopes: ["gmail.modify"],
    annotations: { title: "Modify Email", destructiveHint: true, idempotentHint: true },
  },
  {
    name: "delete_email",
    description: "Permanently deletes an email",
    schema: DeleteEmailSchema,
    scopes: ["gmail.modify"],
    annotations: { title: "Delete Email", destructiveHint: true },
  },
  {
    name: "batch_modify_emails",
    description: "Modifies labels for multiple emails in batches",
    schema: BatchModifyEmailsSchema,
    scopes: ["gmail.modify"],
    annotations: { title: "Batch Modify Emails", destructiveHint: true, idempotentHint: true },
  },
  {
    name: "batch_delete_emails",
    description: "Permanently deletes multiple emails in batches",
    schema: BatchDeleteEmailsSchema,
    scopes: ["gmail.modify"],
    annotations: { title: "Batch Delete Emails", destructiveHint: true },
  },

  // Label operations
  {
    name: "list_email_labels",
    description: "Retrieves all available Gmail labels",
    schema: ListEmailLabelsSchema,
    scopes: ["gmail.readonly", "gmail.modify", "gmail.labels"],
    annotations: { title: "List Email Labels", readOnlyHint: true },
  },
  {
    name: "create_label",
    description: "Creates a new Gmail label",
    schema: CreateLabelSchema,
    scopes: ["gmail.modify", "gmail.labels"],
    annotations: { title: "Create Label", destructiveHint: false },
  },
  {
    name: "update_label",
    description: "Updates an existing Gmail label",
    schema: UpdateLabelSchema,
    scopes: ["gmail.modify", "gmail.labels"],
    annotations: { title: "Update Label", destructiveHint: true, idempotentHint: true },
  },
  {
    name: "delete_label",
    description: "Deletes a Gmail label",
    schema: DeleteLabelSchema,
    scopes: ["gmail.modify", "gmail.labels"],
    annotations: { title: "Delete Label", destructiveHint: true },
  },
  {
    name: "get_or_create_label",
    description: "Gets an existing label by name or creates it if it doesn't exist",
    schema: GetOrCreateLabelSchema,
    scopes: ["gmail.modify", "gmail.labels"],
    annotations: { title: "Get or Create Label", destructiveHint: false, idempotentHint: true },
  },

  // Filter operations (require settings scope)
  {
    name: "list_filters",
    description: "Retrieves all Gmail filters",
    schema: ListFiltersSchema,
    scopes: ["gmail.settings.basic"],
    annotations: { title: "List Filters", readOnlyHint: true },
  },
  {
    name: "get_filter",
    description: "Gets details of a specific Gmail filter",
    schema: GetFilterSchema,
    scopes: ["gmail.settings.basic"],
    annotations: { title: "Get Filter", readOnlyHint: true },
  },
  {
    name: "create_filter",
    description: "Creates a new Gmail filter with custom criteria and actions",
    schema: CreateFilterSchema,
    scopes: ["gmail.settings.basic"],
    annotations: { title: "Create Filter", destructiveHint: false },
  },
  {
    name: "delete_filter",
    description: "Deletes a Gmail filter",
    schema: DeleteFilterSchema,
    scopes: ["gmail.settings.basic"],
    annotations: { title: "Delete Filter", destructiveHint: true },
  },
  {
    name: "create_filter_from_template",
    description: "Creates a filter using a pre-defined template for common scenarios",
    schema: CreateFilterFromTemplateSchema,
    scopes: ["gmail.settings.basic"],
    annotations: { title: "Create Filter from Template", destructiveHint: false },
  },

  // Reply-all operation
  {
    name: "reply_all",
    description: "Replies to all recipients of an email. Automatically fetches the original email to build the recipient list (To, CC) and sets proper threading headers.",
    schema: ReplyAllSchema,
    scopes: ["gmail.modify", "gmail.compose", "gmail.send"],
    annotations: { title: "Reply All", destructiveHint: false },
  },

  // ===== Google Calendar =====
  {
    name: "calendar_list_events",
    description: "Lists upcoming events from the user's Google Calendar. Returns events sorted by start time.",
    schema: CalendarListEventsSchema,
    scopes: ["calendar", "calendar.readonly", "calendar.events"],
    annotations: { title: "List Calendar Events", readOnlyHint: true },
  },
  {
    name: "calendar_create_event",
    description: "Creates a new event in Google Calendar. Supports timed events (with start/end datetime) or all-day events (with date only).",
    schema: CalendarCreateEventSchema,
    scopes: ["calendar", "calendar.events"],
    annotations: { title: "Create Calendar Event", destructiveHint: false },
  },
  {
    name: "calendar_update_event",
    description: "Updates an existing Google Calendar event. Only provided fields are changed.",
    schema: CalendarUpdateEventSchema,
    scopes: ["calendar", "calendar.events"],
    annotations: { title: "Update Calendar Event", destructiveHint: false },
  },
  {
    name: "calendar_delete_event",
    description: "Deletes an event from Google Calendar.",
    schema: CalendarDeleteEventSchema,
    scopes: ["calendar", "calendar.events"],
    annotations: { title: "Delete Calendar Event", destructiveHint: true },
  },

  // ===== Google Tasks =====
  {
    name: "tasks_list_tasklists",
    description: "Lists the user's Google Tasks task lists. Each task list has its own set of tasks.",
    schema: TasksListTaskListsSchema,
    scopes: ["tasks", "tasks.readonly"],
    annotations: { title: "List Task Lists", readOnlyHint: true },
  },
  {
    name: "tasks_list_tasks",
    description: "Lists tasks in a Google Tasks task list. Defaults to the user's primary task list if no taskListId given.",
    schema: TasksListTasksSchema,
    scopes: ["tasks", "tasks.readonly"],
    annotations: { title: "List Tasks", readOnlyHint: true },
  },
  {
    name: "tasks_create_task",
    description: "Creates a new task in a Google Tasks list. Title is required, notes and due date optional.",
    schema: TasksCreateTaskSchema,
    scopes: ["tasks"],
    annotations: { title: "Create Task", destructiveHint: false },
  },
  {
    name: "tasks_complete_task",
    description: "Marks a Google Tasks task as completed.",
    schema: TasksCompleteTaskSchema,
    scopes: ["tasks"],
    annotations: { title: "Complete Task", destructiveHint: false },
  },
  {
    name: "tasks_delete_task",
    description: "Deletes a task from a Google Tasks list.",
    schema: TasksDeleteTaskSchema,
    scopes: ["tasks"],
    annotations: { title: "Delete Task", destructiveHint: true },
  },

  // ===== Google Contacts (People API) =====
  {
    name: "contacts_search",
    description: "Searches the user's Google Contacts (the phone address book synced from their Android device) by name, phone number, email address or organization. Returns names, phone numbers, emails and notes. Use this instead of asking the user for a phone number.",
    schema: ContactsSearchSchema,
    scopes: ["contacts", "contacts.readonly"],
    annotations: { title: "Search Contacts", readOnlyHint: true },
  },
  {
    name: "contacts_list",
    description: "Lists the user's full Google Contacts address book with names, phone numbers and email addresses. Handles pagination internally. Use withPhoneOnly to get just the phone book.",
    schema: ContactsListSchema,
    scopes: ["contacts", "contacts.readonly"],
    annotations: { title: "List Contacts", readOnlyHint: true },
  },
  {
    name: "contacts_get",
    description: "Gets the full record of a single Google contact by resource name, including all phone numbers, emails, addresses, birthdays, organizations and notes.",
    schema: ContactsGetSchema,
    scopes: ["contacts", "contacts.readonly"],
    annotations: { title: "Get Contact", readOnlyHint: true },
  },
];

// Convert tool definitions to MCP tool format
export function toMcpTools(tools: ToolDefinition[]) {
  return tools.map(tool => ({
    name: tool.name,
    description: tool.description,
    inputSchema: zodToJsonSchema(tool.schema),
    annotations: tool.annotations,
  }));
}

// Get a tool definition by name
export function getToolByName(name: string): ToolDefinition | undefined {
  return toolDefinitions.find(t => t.name === name);
}
