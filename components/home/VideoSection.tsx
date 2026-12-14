'use client'
import { useState } from 'react'
import { useLang } from '@/lib/lang'
import { Play } from 'lucide-react'

export default function VideoSection() {
  const { t } = useLang()
  const [isPlaying, setIsPlaying] = useState(false)

  // Replace VIDEO_ID with actual YouTube video ID
  const VIDEO_ID = '[YOUTUBE_VIDEO_ID]'
  const hasVideo = VIDEO_ID !== '[YOUTUBE_VIDEO_ID]'

  return (
    <section className="section bg-machine-steel/5" aria-label="Mill walkthrough video">
      <div className="max-w-2xl mx-auto">
        <h2 className="section-title text-center mb-3">{t.video.title}</h2>
        <p className="section-subtitle text-center mb-5">
          {/* Chapter markers */}
          <span className="inline-flex flex-wrap gap-1.5 justify-center">
            {[
              'Paddy Intake',
              'Cleaning',
              'Shelling',
              'Whitening',
              'Polishing',
              'Grading',
              'Packing',
            ].map((chapter) => (
              <span
                key={chapter}
                className="bg-paddy-green/10 text-paddy-green text-xs font-semibold px-2.5 py-1 rounded-full"
              >
                {chapter}
              </span>
            ))}
          </span>
        </p>

        <div className="relative aspect-video bg-paddy-green-dark rounded-[8px] overflow-hidden border-2 border-industrial-border shadow-md">
          {!isPlaying || !hasVideo ? (
            /* FHD Walkthrough Thumbnail */
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img
                src="/images/mill-walkthrough.jpg"
                alt="Polished white rice flowing in a modern rice mill"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center gap-3 p-4">
                <button
                  onClick={() => hasVideo && setIsPlaying(true)}
                  className={`btn-primary text-base px-6 py-3 shadow-lg ${!hasVideo ? 'opacity-90 cursor-not-allowed' : ''}`}
                  aria-label={t.video.playButton}
                  disabled={!hasVideo}
                >
                  <Play className="w-5 h-5" aria-hidden="true" />
                  {t.video.playButton}
                </button>
                {!hasVideo && (
                  <p className="text-white/90 text-sm bg-black/60 px-3 py-1 rounded-[6px]">
                    [VIDEO: Provide YouTube link to enable video playback]
                  </p>
                )}
              </div>
            </div>
          ) : (
            <iframe
              src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&cc_load_policy=1`}
              title={t.video.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>

        <p className="text-sm text-machine-steel text-center mt-3">
          Captions available. Video loads only when you press Play.
        </p>
      </div>
    </section>
  )
}

