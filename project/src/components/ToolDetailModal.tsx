import { X, ExternalLink, AlertCircle } from 'lucide-react';
import { AITool } from '../lib/supabase';

interface ToolDetailModalProps {
  tool: AITool;
  onClose: () => void;
}

function convertYoutubeUrl(url: string): string {
  if (!url) return '';

  try {
    if (url.includes('youtube.com/embed/')) {
      return url;
    }

    let videoId = '';

    if (url.includes('youtube.com/watch?v=')) {
      videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('youtube.com/shorts/')) {
      videoId = url.split('shorts/')[1].split('?')[0];
    }

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }

    return url;
  } catch {
    return url;
  }
}

export default function ToolDetailModal({ tool, onClose }: ToolDetailModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{tool.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              {tool.category}
            </span>
          </div>

          {tool.video_url && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Video Tutorial</h3>
              <div className="aspect-video rounded-lg overflow-hidden bg-gray-900">
                <iframe
                  src={convertYoutubeUrl(tool.video_url)}
                  title={tool.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Deskripsi</h3>
            <p className="text-gray-700 leading-relaxed">{tool.description}</p>
          </div>

          {tool.is_maintenance && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-yellow-900">Mode Maintenance</p>
                <p className="text-yellow-800 text-sm mt-1">
                  Tool ini sedang dalam perbaikan. Silakan coba lagi nanti.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          {tool.is_maintenance ? (
            <button
              disabled
              className="w-full px-6 py-3 bg-gray-400 text-white font-semibold rounded-lg cursor-not-allowed"
            >
              Sedang dalam Maintenance
            </button>
          ) : (
            <a
              href={tool.tool_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: '#171719' }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Akses Sekarang
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
