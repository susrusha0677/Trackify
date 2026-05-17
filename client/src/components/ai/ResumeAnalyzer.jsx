import { motion } from 'framer-motion';
import { FileUp, CheckCircle2, AlertCircle, AlertTriangle, Play } from 'lucide-react';
import Button from '../ui/Button';

export const ResumeUploader = ({ onUpload, isAnalyzing }) => {
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files[0] || e.target.files[0];
    if (file && file.type === 'application/pdf') {
      onUpload(file);
    } else {
      alert('Please upload a PDF file.');
    }
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center bg-primary/5 hover:bg-primary/10 transition-colors"
    >
      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
        <FileUp className="w-6 h-6 text-primary-light" />
      </div>
      <h3 className="text-white font-medium mb-1">Upload your resume</h3>
      <p className="text-sm text-slate-400 mb-6">Drop your PDF here or click to browse</p>
      
      <input
        type="file"
        id="resume-upload"
        accept="application/pdf"
        className="hidden"
        onChange={handleDrop}
      />
      <label htmlFor="resume-upload">
        <Button as="span" loading={isAnalyzing} className="cursor-pointer">
          Select PDF
        </Button>
      </label>
    </div>
  );
};

export const AISuggestions = ({ suggestions, matchScore, keywords }) => {
  if (!suggestions?.length) return null;

  const iconMap = {
    add: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />,
    improve: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />,
    missing: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />,
  };

  const bgMap = {
    add: 'bg-emerald-500/10 border-emerald-500/20',
    improve: 'bg-amber-500/10 border-amber-500/20',
    missing: 'bg-rose-500/10 border-rose-500/20',
  };

  return (
    <div className="space-y-6">
      {/* Match Score */}
      {matchScore !== null && (
        <div className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-surface-border">
          <div className="relative w-16 h-16 shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" className="text-surface-raised" strokeWidth="6" />
              <circle
                cx="32" cy="32" r="28" fill="none" stroke="currentColor"
                className="text-primary match-circle"
                strokeWidth="6"
                strokeDasharray={2 * Math.PI * 28}
                strokeDashoffset={2 * Math.PI * 28 * (1 - matchScore / 100)}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display font-bold text-white text-sm">{matchScore}%</span>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-white">Match Score</h4>
            <p className="text-sm text-slate-400">Based on AI analysis against the JD.</p>
          </div>
        </div>
      )}

      {/* Suggestions List */}
      <div>
        <h4 className="font-medium text-white mb-3 flex items-center gap-2">
          <Play className="w-4 h-4 text-primary" />
          Actionable Suggestions
        </h4>
        <div className="space-y-3">
          {suggestions.map((s, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i}
              className={`p-4 rounded-xl border flex gap-3 ${bgMap[s.type]}`}
            >
              {iconMap[s.type]}
              <p className="text-sm text-slate-200 leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Keywords */}
      {keywords?.length > 0 && (
        <div>
           <h4 className="font-medium text-white mb-3 text-sm text-slate-400">Missing Keywords to Add:</h4>
           <div className="flex flex-wrap gap-2">
              {keywords.map((k, i) => (
                <span key={i} className="px-2 py-1 rounded-md bg-surface-raised border border-surface-border text-xs text-slate-300">
                  {k}
                </span>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};
