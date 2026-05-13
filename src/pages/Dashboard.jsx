import React from 'react'
import FileUpload from '../components/FileUpload'
import FileList from '../components/FileList'
import SummaryCard from '../components/SummaryCard';
import ChatWindow from '../components/ChatWindow';

export default function Dashboard() {
  return (
    <div className="h-screen flex">
      
      <div className="w-1/4 border-r p-4 space-y-4">
        <h1 className="text-2xl font-bold">
          AI Docs
        </h1>

        <FileUpload />
        <FileList />
      </div>

      <div className="flex-1 p-6 flex flex-col gap-4">
        <SummaryCard />
        <ChatWindow />
      </div>
    </div>
  );
}
