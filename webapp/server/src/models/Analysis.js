import mongoose from 'mongoose';

const analyticsBreakdownSchema = new mongoose.Schema({
  label: String,
  value: Number,
}, { _id: false });

const suggestedSkillSchema = new mongoose.Schema({
  skill: String,
  time_estimate: String,
  priority: String,
}, { _id: false });

const resourceSchema = new mongoose.Schema({
  title: String,
  type: String,
  url: String,
}, { _id: false });

const milestoneSchema = new mongoose.Schema({
  step: Number,
  title: String,
  duration: String,
  status: { type: String, enum: ['pending', 'active', 'completed'], default: 'pending' },
  resources: [resourceSchema],
  projects: [String],
}, { _id: false });

const analyticsSchema = new mongoose.Schema({
  score: Number,
  score_label: String,
  breakdown: [analyticsBreakdownSchema],
  pros: [String],
  cons: [String],
  skill_gaps: [String],
  suggested_skills: [suggestedSkillSchema],
}, { _id: false });

const learningPathSchema = new mongoose.Schema({
  total_duration: String,
  milestones: [milestoneSchema],
}, { _id: false });

const profileImprovementSchema = new mongoose.Schema({
  resume_rewrite: [String],
  enhancements: [String],
  company_specific: [String],
}, { _id: false });

const analysisSchema = new mongoose.Schema(
  {
    resumeText: { type: String, required: true },
    role: { type: String, required: true },
    company: { type: String, default: '' },
    filename: { type: String },
    analytics: analyticsSchema,
    learning_path: learningPathSchema,
    profile_improvement: profileImprovementSchema,
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    error: String,
  },
  {
    timestamps: true,
  }
);

const Analysis = mongoose.model('Analysis', analysisSchema);
export default Analysis;
