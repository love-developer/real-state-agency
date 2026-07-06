import React, { useState, useRef } from 'react';
import { X, Play, Pause, Volume2, VolumeX, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface VideoTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  propertyTitle: string;
}

export default function VideoTourModal({ isOpen, onClose, videoUrl, propertyTitle }: VideoTourModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!isOpen) return null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const restartVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <div
      id="video-tour-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-5xl bg-[#080808] border border-gold-500/20 rounded-sm overflow-hidden shadow-[0_20px_50px_rgba(196,145,55,0.1)]"
      >
        {/* Top Header Overlay */}
        <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black to-transparent z-10 flex justify-between items-center">
          <div>
            <span className=" text-[8px] tracking-[0.25em] text-gold-400 uppercase">
              CINEMATIC DRONE FLIGHT
            </span>
            <h4 className="text-[14px] text-white leading-tight">
              {propertyTitle} &bull; 4K UHD
            </h4>
          </div>
          <button
            onClick={onClose}
            className="p-2 border border-white/10 hover:border-gold-400 bg-black/40 hover:bg-gold-500/10 text-white hover:text-gold-300 transition-colors rounded-sm cursor-pointer focus:outline-none"
            aria-label="Close Video Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Screen */}
        <div className="relative aspect-video bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            src={videoUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />

          {/* Luxury watermark indicator */}
          <div className="absolute bottom-16 right-6 text-[12px] tracking-[0.3em] text-gold-400/50 uppercase pointer-events-none">
            AURA MASTERPIECE &bull; ARCHIVAL
          </div>
        </div>

        {/* Video Controls Bar */}
        <div className="p-4 bg-[#0a0a0a] border-t border-white/5 flex justify-between items-center">
          <div className="flex gap-2">
            <button
              onClick={togglePlay}
              className="p-2.5 bg-gold-500/10 border border-gold-400/30 hover:border-gold-300 text-gold-300 hover:text-white transition-all rounded-sm cursor-pointer focus:outline-none"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={toggleMute}
              className="p-2.5 bg-black border border-white/5 hover:border-gold-400 text-gray-400 hover:text-gold-300 transition-all rounded-sm cursor-pointer focus:outline-none"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={restartVideo}
              className="p-2.5 bg-black border border-white/5 hover:border-gold-400 text-gray-400 hover:text-gold-300 transition-all rounded-sm cursor-pointer focus:outline-none"
              title="Restart Video"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[12px]  text-gray-500 tracking-wider">
            {isPlaying ? 'ACTIVE DRONE FLIGHT FEED' : 'FEEDS STREAMING PAUSED'}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
