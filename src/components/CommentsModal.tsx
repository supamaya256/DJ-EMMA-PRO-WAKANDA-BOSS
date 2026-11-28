import React, { useState, useEffect } from 'react';
import { X, MessageSquare, Send, Clock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Comment } from '../types';
import { supabase } from '../lib/supabase';

interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: string;
  targetType: 'news' | 'live' | 'nonstop';
  targetTitle: string;
  onCommentAdded?: (targetId: string, count: number) => void;
}

export const CommentsModal: React.FC<CommentsModalProps> = ({
  isOpen,
  onClose,
  targetId,
  targetType,
  targetTitle,
  onCommentAdded,
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authorName, setAuthorName] = useState(() => {
    return localStorage.getItem('dj_emma_commenter_name') || '';
  });
  const [content, setContent] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Helper to read cached comments from localStorage
  const getCachedComments = (id: string): Comment[] => {
    try {
      const raw = localStorage.getItem(`dj_emma_comments_${id}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore JSON error
    }
    return [];
  };

  // Helper to persist cached comments
  const setCachedComments = (id: string, list: Comment[]) => {
    try {
      localStorage.setItem(`dj_emma_comments_${id}`, JSON.stringify(list));
      
      // Also update counts in localStorage
      const countsRaw = localStorage.getItem('dj_emma_comment_counts') || '{}';
      const counts = JSON.parse(countsRaw);
      counts[id] = list.length;
      localStorage.setItem('dj_emma_comment_counts', JSON.stringify(counts));
    } catch {
      // Ignore storage errors
    }
  };

  // Load comments whenever modal opens for targetId
  useEffect(() => {
    if (!isOpen || !targetId) return;

    let isMounted = true;
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    // Initial instant hydrate from localStorage cache to prevent flicker
    const cached = getCachedComments(targetId);
    if (cached.length > 0) {
      setComments(cached);
    }

    const loadComments = async () => {
      try {
        // 1. Primary: Direct query to Supabase Cloud
        const { data, error } = await supabase
          .from('comments')
          .select('*')
          .eq('target_id', targetId)
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          const mapped: Comment[] = data.map((item: any) => ({
            id: item.id || `comment-${Date.now()}`,
            targetId: item.target_id || targetId,
            targetType: (item.target_type as 'news' | 'live' | 'nonstop') || targetType,
            authorName: item.author_name || 'Wakanda Fan',
            content: item.content || '',
            createdAt: item.created_at || new Date().toISOString(),
          }));

          // Merge any locally pending comments that might not have reached Supabase yet
          const combinedMap = new Map<string, Comment>();
          // Add Supabase comments first
          mapped.forEach((c) => combinedMap.set(c.id, c));
          // Add local cached comments
          cached.forEach((c) => {
            if (!combinedMap.has(c.id)) {
              combinedMap.set(c.id, c);
            }
          });

          const finalList = Array.from(combinedMap.values()).sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );

          if (isMounted) {
            setComments(finalList);
            setCachedComments(targetId, finalList);
            onCommentAdded?.(targetId, finalList.length);
          }
          return;
        }

        // 2. Secondary: Fallback to local server API (for local dev mode)
        const res = await fetch(`/api/comments?targetId=${encodeURIComponent(targetId)}`).catch(() => null);
        if (res && res.ok) {
          const serverData = await res.json();
          if (Array.isArray(serverData) && isMounted) {
            const mapped: Comment[] = serverData.map((item: any) => ({
              id: item.id,
              targetId: item.targetId || targetId,
              targetType: item.targetType || targetType,
              authorName: item.authorName || 'Wakanda Fan',
              content: item.content || '',
              createdAt: item.createdAt || new Date().toISOString(),
            }));
            setComments(mapped);
            setCachedComments(targetId, mapped);
            onCommentAdded?.(targetId, mapped.length);
            return;
          }
        }

        // 3. Keep cached comments if both remote options failed
        if (isMounted && cached.length > 0) {
          setComments(cached);
        }
      } catch (err) {
        console.warn('Could not load comments from Supabase:', err);
        if (isMounted && cached.length > 0) {
          setComments(cached);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadComments();

    return () => {
      isMounted = false;
    };
  }, [isOpen, targetId, targetType]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanContent = content.trim();
    if (!cleanContent) {
      setErrorMsg('Please write a comment before posting.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const chosenName = authorName.trim() || 'Wakanda Fan';
    localStorage.setItem('dj_emma_commenter_name', chosenName);

    const newComment: Comment = {
      id: `comment-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      targetId,
      targetType,
      authorName: chosenName,
      content: cleanContent,
      createdAt: new Date().toISOString(),
    };

    // Immediately update UI so user has instant feedback without page refresh
    const updatedList = [newComment, ...comments];
    setComments(updatedList);
    setCachedComments(targetId, updatedList);
    onCommentAdded?.(targetId, updatedList.length);
    setContent('');

    try {
      // 1. Direct Supabase insert
      const { error: insertErr } = await supabase.from('comments').insert({
        id: newComment.id,
        target_id: newComment.targetId,
        target_type: newComment.targetType,
        author_name: newComment.authorName,
        content: newComment.content,
        created_at: newComment.createdAt,
      });

      if (!insertErr) {
        setSuccessMsg('Your comment has been posted to Supabase!');
        setTimeout(() => setSuccessMsg(null), 3500);
        return;
      }

      console.warn('Supabase comment insert note:', insertErr.message);

      // 2. Server API fallback if available
      await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetId,
          targetType,
          authorName: chosenName,
          content: cleanContent,
        }),
      }).catch(() => null);

      setSuccessMsg('Your comment has been posted!');
      setTimeout(() => setSuccessMsg(null), 3500);
    } catch {
      // UI is already updated via local state & cache, confirm to user
      setSuccessMsg('Your comment has been saved!');
      setTimeout(() => setSuccessMsg(null), 3500);
    } finally {
      setSubmitting(false);
    }
  };

  const formatCommentTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const diffSecs = Math.floor((Date.now() - date.getTime()) / 1000);
      if (diffSecs < 60) return 'Just now';
      if (diffSecs < 3600) return `${Math.floor(diffSecs / 60)}m ago`;
      if (diffSecs < 86400) return `${Math.floor(diffSecs / 3600)}h ago`;
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return 'Recent';
    }
  };

  const getTypeLabel = () => {
    switch (targetType) {
      case 'live':
        return 'LIVE MIX';
      case 'nonstop':
        return 'NONSTOP';
      default:
        return 'NEWS POST';
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#10291a]/75 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl bg-[#ffffff] text-[#10291a] border border-[rgba(16,41,26,0.2)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[rgba(16,41,26,0.12)] bg-[#f6f7f4] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 pr-3">
            <div className="w-8 h-8 rounded-lg bg-[#10291a] text-[#c6f35c] flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div className="truncate">
              <span className="text-[10px] font-mono font-medium tracking-[0.18em] uppercase text-[#4f8a12] block">
                {getTypeLabel()} · COMMENTS ({comments.length})
              </span>
              <h3 className="text-sm sm:text-base font-semibold text-[#10291a] truncate uppercase" title={targetTitle}>
                {targetTitle}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#10291a] hover:bg-[#c6f35c] text-white hover:text-[#10291a] transition shrink-0 cursor-pointer"
            aria-label="Close comments"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 min-h-[160px] bg-[#ffffff]">
          {loading && comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-[#6a7a6f] gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-[#4f8a12]" />
              <span className="text-xs font-medium">Loading comments...</span>
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-10 space-y-2 text-[#6a7a6f]">
              <MessageSquare className="w-8 h-8 mx-auto opacity-50" />
              <p className="text-sm font-semibold text-[#10291a] uppercase">No comments yet</p>
              <p className="text-xs">
                Be the first to share your thoughts for DJ EMMA PRO!
              </p>
            </div>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="p-3.5 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.1)] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#10291a] text-[#c6f35c] flex items-center justify-center text-[10px] font-bold uppercase">
                      {comment.authorName ? comment.authorName.charAt(0).toUpperCase() : 'W'}
                    </div>
                    <span className="text-xs font-semibold text-[#10291a]">
                      {comment.authorName || 'Wakanda Fan'}
                    </span>
                  </div>

                  <span className="text-[10px] text-[#6a7a6f] flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3" />
                    {formatCommentTime(comment.createdAt)}
                  </span>
                </div>

                <p className="text-xs text-[#2c4434] pl-8 whitespace-pre-line leading-relaxed">
                  {comment.content}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Comment Posting Form */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-[rgba(16,41,26,0.12)] bg-[#f6f7f4] shrink-0 space-y-2.5">
          {errorMsg && (
            <div className="text-[11px] text-red-700 bg-red-100 rounded-md border border-red-300 px-3 py-1.5 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="text-[11px] text-[#10291a] bg-[#c6f35c]/35 rounded-md border border-[#4f8a12]/40 px-3 py-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#4f8a12]" />
              <span>{successMsg}</span>
            </div>
          )}

          <input
            type="text"
            placeholder="Your Name (e.g. Brian, Wakanda Fan)"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            maxLength={40}
            className="w-full px-3 py-2 rounded-lg bg-[#ffffff] border border-[rgba(16,41,26,0.16)] text-xs text-[#10291a] placeholder-[#6a7a6f] focus:outline-none focus:border-[#4f8a12]"
          />

          <div className="flex gap-2">
            <textarea
              placeholder="Write your comment or reaction..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={2}
              maxLength={400}
              className="flex-1 px-3 py-2 rounded-lg bg-[#ffffff] border border-[rgba(16,41,26,0.16)] text-xs text-[#10291a] placeholder-[#6a7a6f] focus:outline-none focus:border-[#4f8a12] resize-none"
            />

            <button
              type="submit"
              disabled={submitting || !content.trim()}
              className="self-end px-4 py-2.5 rounded-lg bg-[#10291a] hover:bg-[#c6f35c] text-white hover:text-[#10291a] font-mono font-medium text-xs uppercase tracking-wider flex items-center gap-1.5 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Post</span>
                </>
              )}
            </button>
          </div>

          <div className="text-[10px] text-[#6a7a6f] flex items-center justify-between px-0.5 font-mono">
            <span>Anyone can comment · No login required</span>
            <span>{content.length}/400</span>
          </div>
        </form>
      </div>
    </div>
  );
};
