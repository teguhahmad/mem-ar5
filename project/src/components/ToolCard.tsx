import { ArrowRight } from 'lucide-react';
import { AITool } from '../lib/supabase';

interface ToolCardProps {
  tool: AITool;
  onClick: () => void;
}

export default function ToolCard({ tool, onClick }: ToolCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-all cursor-pointer border border-gray-200 hover:border-blue-400 group"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {tool.title}
        </h3>
        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
      </div>

      <p className="text-gray-600 text-sm line-clamp-3 mb-3">
        {tool.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
          {tool.category}
        </span>
      </div>
    </div>
  );
}
