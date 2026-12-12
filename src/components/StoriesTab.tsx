import { useState } from 'react';
import { Plus, MessageSquare, ChevronDown } from 'lucide-react';
import { Modal } from './Modal';
import { VoteButton } from './VoteButton';
import { EmptyState } from './EmptyState';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SEED_STORIES, STORY_TAGS } from '../data/seed';
import type { Story } from '../types';

const TAG_COLORS: Record<string, string> = {
  'Handled a Price Drop': 'text-emeraldx border-emeraldx/30 bg-emeraldx/10',
  'Beat FOMO': 'text-amber-300 border-amber-300/30 bg-amber-300/10',
  'Recovered from Setback': 'text-coral border-coral/30 bg-coral/10',
  'Stayed Patient': 'text-sky-300 border-sky-300/30 bg-sky-300/10',
  'Learned from a Mistake': 'text-offwhite/70 border-forest-600 bg-forest-800',
};

function StoryCard({ story, onVote, onReply }: { story: Story; onVote: () => void; onReply: (text: string) => void }) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  return (
    <article className="card p-4 space-y-3 animate-fade-up">
      <div className="flex items-center justify-between gap-2">
        <span className={`text-[11px] font-medium border rounded-full px-2.5 py-1 ${TAG_COLORS[story.tag] ?? TAG_COLORS['Learned from a Mistake']}`}>
          {story.tag}
        </span>
        <span className="text-[11px] text-offwhite/35">{story.date}</span>
      </div>
      <h3 className="text-[15px] font-semibold leading-snug">{story.title}</h3>
      <p className="text-[13px] text-offwhite/70 leading-relaxed">{story.story}</p>
      <div className="bg-emeraldx/8 border-l-2 border-emeraldx rounded-r-lg px-3.5 py-2.5">
        <p className="text-[11px] font-semibold text-emeraldx uppercase tracking-wide mb-1">Key Lesson</p>
        <p className="text-[13px] text-offwhite/85 leading-relaxed">{story.lesson}</p>
      </div>
      <div className="flex items-center gap-2 pt-1">
        <VoteButton kind="helpful" count={story.helpful} active={false} onToggle={onVote} />
        <button
          onClick={() => setReplyOpen((o) => !o)}
          aria-expanded={replyOpen}
          className="flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1.5 border border-forest-600 text-offwhite/60 hover:text-offwhite hover:bg-forest-800 transition-all active:scale-95"
        >
          <MessageSquare size={14} />
          Notes · {story.replies.length}
          <ChevronDown size={13} className={`transition-transform duration-200 ${replyOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {replyOpen && (
        <div className="space-y-3 pt-1 animate-fade-up">
          {story.replies.map((r, i) => (
            <div key={i} className="bg-forest-900/70 rounded-lg px-3.5 py-2.5">
              <p className="text-[11px] font-semibold text-emeraldx mb-0.5">{r.author}</p>
              <p className="text-[13px] text-offwhite/70 leading-relaxed">{r.text}</p>
            </div>
          ))}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!replyText.trim()) return;
              onReply(replyText.trim());
              setReplyText('');
            }}
          >
            <input
              className="input-field flex-1 text-sm"
              placeholder="Leave a supportive note..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              maxLength={300}
            />
            <button type="submit" className="btn-ghost text-sm" disabled={!replyText.trim()}>
              Send
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

export function StoriesTab() {
  const [stories, setStories] = useLocalStorage<Story[]>('cc_stories_v1', SEED_STORIES);
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState(STORY_TAGS[0]);
  const [story, setStory] = useState('');
  const [lesson, setLesson] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !story.trim() || !lesson.trim()) {
      setError('Please fill in the title, your story, and the key lesson.');
      return;
    }
    setStories((prev) => [
      {
        id: `s-${Date.now()}`,
        title: title.trim(),
        tag,
        story: story.trim(),
        lesson: lesson.trim(),
        helpful: 0,
        replies: [],
        date: 'Just now',
      },
      ...prev,
    ]);
    setTitle('');
    setTag(STORY_TAGS[0]);
    setStory('');
    setLesson('');
    setError('');
    setFormOpen(false);
  };

  const vote = (id: string) =>
    setStories((prev) => prev.map((s) => (s.id === id ? { ...s, helpful: s.helpful + 1 } : s)));
  const reply = (id: string, text: string) =>
    setStories((prev) =>
      prev.map((s) => (s.id === id ? { ...s, replies: [...s.replies, { author: 'You', text }] } : s))
    );

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Psychology &amp; Survival Stories</h2>
          <p className="text-xs text-offwhite/50 mt-1 leading-relaxed">
            Real experiences of staying calm through drops, panic, and setbacks. Learn from them - never copy them.
          </p>
        </div>
        <button onClick={() => setFormOpen(true)} className="btn-primary shrink-0 flex items-center gap-1.5 text-sm">
          <Plus size={16} />
          Share
        </button>
      </div>

      {stories.map((s) => (
        <StoryCard key={s.id} story={s} onVote={() => vote(s.id)} onReply={(t) => reply(s.id, t)} />
      ))}
      {stories.length === 0 && <EmptyState message="No stories yet. Be the first to share how you stayed calm." />}

      <Modal open={formOpen} onClose={() => setFormOpen(false)} labelledBy="share-title">
        <form onSubmit={submit} className="p-6 space-y-4" id="share-title">
          <h3 className="text-base font-bold">Share Your Experience</h3>
          <div>
            <label htmlFor="st-title" className="text-xs font-medium text-offwhite/70 block mb-1.5">Title</label>
            <input id="st-title" className="input-field text-sm" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. How I handled a 20% drop without panic" maxLength={120} />
          </div>
          <div>
            <label htmlFor="st-tag" className="text-xs font-medium text-offwhite/70 block mb-1.5">Situation Tag</label>
            <select id="st-tag" className="input-field text-sm" value={tag} onChange={(e) => setTag(e.target.value)}>
              {STORY_TAGS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="st-story" className="text-xs font-medium text-offwhite/70 block mb-1.5">Story</label>
            <textarea id="st-story" className="input-field text-sm min-h-[100px] resize-y" value={story} onChange={(e) => setStory(e.target.value)} placeholder="What happened, how you felt, and what you did..." maxLength={1500} />
          </div>
          <div>
            <label htmlFor="st-lesson" className="text-xs font-medium text-offwhite/70 block mb-1.5">Key Lesson Learned</label>
            <textarea id="st-lesson" className="input-field text-sm min-h-[64px] resize-y" value={lesson} onChange={(e) => setLesson(e.target.value)} placeholder="The one thing you would tell your past self..." maxLength={400} />
          </div>
          {error && <p className="text-xs text-coral">{error}</p>}
          <button type="submit" className="btn-primary w-full">Post Story</button>
          <p className="text-[11px] text-offwhite/40 text-center">Saved only on this device. Never copy anyone's financial decisions.</p>
        </form>
      </Modal>
    </div>
  );
}
