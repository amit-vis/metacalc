import { forwardToBackend } from "@/lib/server/backend";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest){
    const body = await req.json().catch(()=>({}));
    return forwardToBackend(req, "/app/admin/login", {body})
}