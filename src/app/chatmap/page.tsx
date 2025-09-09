// app/chatmap/page.tsx
"use client";
import React from "react";
import { MessageThreadFull } from "@/components/tambo/message-thread-full";

export default function ChatMapPage() {
  return (
    <div className="h-screen flex bg-gray-50">
      <div className="flex-1 p-4">
        <div className="h-full bg-white rounded-lg shadow-lg flex flex-col">
          {/* Header */}
          <div className="p-4 border-b bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
            <h2 className="text-xl font-bold">🗺️ ChatMap</h2>
            <p className="text-blue-100 text-sm">
              Control maps with natural language
            </p>
          </div>

          {/* Quick Examples */}
          <div className="p-3 bg-gray-50 border-b text-xs space-y-1">
            <div className="text-gray-600 font-medium">Try these commands:</div>
            <div className="text-blue-600">
              &quot;Find hospitals near Chennai Central&quot;
            </div>
            <div className="text-blue-600">&quot;Add marker at Marina Beach&quot;</div>
            <div className="text-blue-600">
              &quot;Draw 3km circle around IIT Madras&quot;
            </div>
          </div>

          {/* Chat Interface */}
          <div className="flex-1 min-h-0">
            <MessageThreadFull
              contextKey="chatmap"
              placeholder="Ask me to find places, add markers, or draw shapes on the map..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
