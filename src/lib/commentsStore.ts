import fs from "fs";
import path from "path";

export interface CommentRec {
  id: string;
  name: string;
  email?: string;
  message: string;
  createdAt: string;
}

const dataDir = path.join(process.cwd(), "data");
const commentsFile = path.join(dataDir, "comments.json");

function ensure() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  if (!fs.existsSync(commentsFile))
    fs.writeFileSync(commentsFile, "[]", "utf8");
}

export function readComments(): CommentRec[] {
  ensure();
  try {
    return JSON.parse(fs.readFileSync(commentsFile, "utf8"));
  } catch {
    return [];
  }
}

export function writeComments(items: CommentRec[]) {
  ensure();
  fs.writeFileSync(commentsFile, JSON.stringify(items, null, 2), "utf8");
}

export function addComment(data: {
  name: string;
  email?: string;
  message: string;
}): CommentRec {
  const items = readComments();
  const rec: CommentRec = {
    id: crypto.randomUUID(),
    name: data.name.trim().slice(0, 80),
    email: data.email?.trim().slice(0, 120) || undefined,
    message: data.message.trim().slice(0, 1000),
    createdAt: new Date().toISOString(),
  };
  items.unshift(rec); // newest first
  writeComments(items);
  return rec;
}

export function deleteComment(id: string) {
  const items = readComments().filter((c) => c.id !== id);
  writeComments(items);
}
