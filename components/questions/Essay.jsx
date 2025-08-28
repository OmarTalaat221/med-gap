import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Save, 
  Eye, 
  Clock, 
  Users, 
  Target, 
  BookOpen, 
  Award, 
  Plus, 
  X,
  AlignLeft,
  Type,
  Hash,
  PenTool,
  Lightbulb,
  CheckCircle,
  Star,
  ArrowLeft
} from 'lucide-react';
import { Button } from './MCQ';

const EssayQuestionInput = () => {
  const [question, setQuestion] = useState('');
  const [instructions, setInstructions] = useState('');
  const [rubric, setRubric] = useState([
    { criteria: 'Content & Ideas', points: 25, description: 'Quality of ideas and content relevance' },
    { criteria: 'Organization', points: 20, description: 'Logical structure and flow' },
    { criteria: 'Language & Style', points: 20, description: 'Grammar, vocabulary, and writing style' },
    { criteria: 'Evidence & Examples', points: 15, description: 'Supporting evidence and examples' },
    { criteria: 'Conclusion', points: 20, description: 'Strong conclusion and summary' }
  ]);
  const [wordLimit, setWordLimit] = useState({ min: 250, max: 500 });
  const [timeLimit, setTimeLimit] = useState(60);
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [sampleAnswer, setSampleAnswer] = useState('');

  const colors = {
    primary: "#0F7490",
    secondary: "#C9AE6C", 
    accent: "#8B5CF6",
    background: "#F9FAFC",
    text: "#202938"
  };

  const difficultyOptions = [
    { value: 'easy', label: 'Easy', color: 'from-green-400 to-green-500', icon: '⭐' },
    { value: 'medium', label: 'Medium', color: 'from-yellow-400 to-yellow-500', icon: '⭐⭐' },
    { value: 'hard', label: 'Hard', color: 'from-red-400 to-red-500', icon: '⭐⭐⭐' }
  ];

  const categoryOptions = [
    'Literature Analysis', 'Creative Writing', 'Argumentative Essay', 'Research Paper',
    'Compare & Contrast', 'Personal Narrative', 'Persuasive Writing', 'Critical Analysis'
  ];

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const updateRubricItem = (index, field, value) => {
    const newRubric = [...rubric];
    newRubric[index][field] = value;
    setRubric(newRubric);
  };

  const addRubricItem = () => {
    setRubric([...rubric, { criteria: '', points: 10, description: '' }]);
  };

  const removeRubricItem = (index) => {
    setRubric(rubric.filter((_, i) => i !== index));
  };

  const totalPoints = rubric.reduce((sum, item) => sum + (item.points || 0), 0);

  const handleSave = () => {
    console.log({
      question,
      instructions,
      rubric,
      wordLimit,
      timeLimit,
      category,
      difficulty,
      tags,
      sampleAnswer,
      totalPoints
    });
  };

  return (
    <div 
      className="min-h-screen p-6"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
            <Button
              type="text"
              className="text-[#0F7490] hover:bg-[#0F7490]/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Question Bank
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 
                className="text-3xl font-bold mb-2 flex items-center space-x-3"
                style={{ color: colors.text }}
              >
                <div 
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: `${colors.primary}20` }}
                >
                  <PenTool className="w-8 h-8" style={{ color: colors.primary }} />
                </div>
                <span>Create Essay Question</span>
              </h1>
              <p className="text-gray-600">Design comprehensive essay assignments for your students</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all duration-300 hover:scale-105"
                style={{ 
                  borderColor: colors.secondary,
                  color: colors.secondary
                }}
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-6 py-2 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 shadow-lg"
                style={{ backgroundColor: colors.primary }}
              >
                <Save className="w-4 h-4" />
                <span>Save Question</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Question Content */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colors.primary}20` }}
                >
                  <FileText className="w-5 h-5" style={{ color: colors.primary }} />
                </div>
                <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
                  Essay Question
                </h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-3" style={{ color: colors.text }}>
                    Main Question/Prompt
                  </label>
                  <div className="relative">
                    <textarea
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Write your essay question or prompt here. Be clear about what you want students to analyze, argue, or explore..."
                      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none transition-all duration-300 resize-none"
                      style={{ 
                        minHeight: '120px',
                        focusBorderColor: colors.primary 
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.primary}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                    <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                      {question.length} characters
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3" style={{ color: colors.text }}>
                    Detailed Instructions
                  </label>
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="Provide detailed instructions, formatting requirements, citation style, specific topics to address, etc..."
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none transition-all duration-300 resize-none"
                    style={{ 
                      minHeight: '100px',
                      focusBorderColor: colors.primary 
                    }}
                    onFocus={(e) => e.target.style.borderColor = colors.primary}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
              </div>
            </div>

            {/* Requirements & Constraints */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colors.accent}20` }}
                >
                  <Target className="w-5 h-5" style={{ color: colors.accent }} />
                </div>
                <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
                  Requirements & Constraints
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Word Limit */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <Type className="w-4 h-4" style={{ color: colors.primary }} />
                    <span className="font-medium" style={{ color: colors.text }}>Word Limit</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Minimum</label>
                      <input
                        type="number"
                        value={wordLimit.min}
                        onChange={(e) => setWordLimit({...wordLimit, min: parseInt(e.target.value)})}
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none"
                        style={{ focusBorderColor: colors.primary }}
                        onFocus={(e) => e.target.style.borderColor = colors.primary}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Maximum</label>
                      <input
                        type="number"
                        value={wordLimit.max}
                        onChange={(e) => setWordLimit({...wordLimit, max: parseInt(e.target.value)})}
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none"
                        style={{ focusBorderColor: colors.primary }}
                        onFocus={(e) => e.target.style.borderColor = colors.primary}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                      />
                    </div>
                  </div>
                </div>

                {/* Time Limit */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="w-4 h-4" style={{ color: colors.secondary }} />
                    <span className="font-medium" style={{ color: colors.text }}>Time Limit</span>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Minutes</label>
                    <input
                      type="number"
                      value={timeLimit}
                      onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                      className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none"
                      style={{ focusBorderColor: colors.primary }}
                      onFocus={(e) => e.target.style.borderColor = colors.primary}
                      onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    />
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    {Math.floor(timeLimit / 60)}h {timeLimit % 60}m
                  </div>
                </div>

                {/* Category */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <BookOpen className="w-4 h-4" style={{ color: colors.accent }} />
                    <span className="font-medium" style={{ color: colors.text }}>Category</span>
                  </div>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none"
                    style={{ focusBorderColor: colors.primary }}
                    onFocus={(e) => e.target.style.borderColor = colors.primary}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  >
                    <option value="">Select...</option>
                    {categoryOptions.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Difficulty & Tags */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-3" style={{ color: colors.text }}>
                    Difficulty Level
                  </label>
                  <div className="flex space-x-2">
                    {difficultyOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setDifficulty(option.value)}
                        className={`flex-1 p-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                          difficulty === option.value 
                            ? `bg-gradient-to-r ${option.color} text-white shadow-lg` 
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >

                        <div className="text-xs">{option.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3" style={{ color: colors.text }}>
                    Tags
                  </label>
                  <div className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag()}
                      placeholder="Add tag..."
                      className="flex-1 p-2 border border-gray-300 rounded-lg text-sm focus:outline-none"
                      style={{ focusBorderColor: colors.primary }}
                      onFocus={(e) => e.target.style.borderColor = colors.primary}
                      onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    />
                    <button
                      onClick={addTag}
                      className="p-2 rounded-lg text-white"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium"
                        style={{ backgroundColor: `${colors.secondary}20`, color: colors.text }}
                      >
                        <span>{tag}</span>
                        <button onClick={() => removeTag(tag)}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Grading Rubric */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${colors.secondary}20` }}
                  >
                    <Award className="w-5 h-5" style={{ color: colors.secondary }} />
                  </div>
                  <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
                    Grading Rubric
                  </h2>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-600">
                    Total: <span className="font-bold" style={{ color: colors.primary }}>{totalPoints} points</span>
                  </div>
                  <button
                    onClick={addRubricItem}
                    className="flex items-center space-x-1 px-3 py-1 rounded-lg text-sm font-medium text-white"
                    style={{ backgroundColor: colors.secondary }}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Criteria</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {rubric.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={item.criteria}
                        onChange={(e) => updateRubricItem(index, 'criteria', e.target.value)}
                        placeholder="Criteria name..."
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm font-medium focus:outline-none"
                        style={{ focusBorderColor: colors.primary }}
                        onFocus={(e) => e.target.style.borderColor = colors.primary}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                      />
                    </div>
                    <div className="flex-2">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateRubricItem(index, 'description', e.target.value)}
                        placeholder="Description..."
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none"
                        style={{ focusBorderColor: colors.primary }}
                        onFocus={(e) => e.target.style.borderColor = colors.primary}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                      />
                    </div>
                    <div className="w-20">
                      <input
                        type="number"
                        value={item.points}
                        onChange={(e) => updateRubricItem(index, 'points', parseInt(e.target.value) || 0)}
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm text-center focus:outline-none"
                        style={{ focusBorderColor: colors.primary }}
                        onFocus={(e) => e.target.style.borderColor = colors.primary}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                      />
                    </div>
                    <button
                      onClick={() => removeRubricItem(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Preview */}
            {showPreview && (
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${colors.accent}20` }}
                  >
                    <Eye className="w-5 h-5" style={{ color: colors.accent }} />
                  </div>
                  <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                    Student View
                  </h3>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2" style={{ color: colors.text }}>
                      Essay Question
                    </h4>
                    <p className="text-sm text-gray-700">
                      {question || 'Your essay question will appear here...'}
                    </p>
                  </div>
                  
                  {instructions && (
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium mb-2 text-blue-800">Instructions</h4>
                      <p className="text-sm text-blue-700">{instructions}</p>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="font-medium text-green-800">Word Count</div>
                      <div className="text-green-600">{wordLimit.min}-{wordLimit.max} words</div>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg">
                      <div className="font-medium text-orange-800">Time Limit</div>
                      <div className="text-orange-600">{timeLimit} minutes</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Statistics */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colors.primary}20` }}
                >
                  <Users className="w-5 h-5" style={{ color: colors.primary }} />
                </div>
                <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                  Question Bank
                </h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Questions</span>
                  <span className="font-semibold" style={{ color: colors.text }}>87</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Essay Questions</span>
                  <span className="font-semibold" style={{ color: colors.text }}>23</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Category</span>
                  <span className="font-semibold" style={{ color: colors.text }}>
                    {category ? '8' : '0'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Avg. Points</span>
                  <span className="font-semibold" style={{ color: colors.text }}>
                    {totalPoints || '0'}
                  </span>
                </div>
              </div>
            </div>

            {/* Writing Tips */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-purple-800">
                  Essay Tips
                </h3>
              </div>
              
              <ul className="space-y-2 text-sm text-purple-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-purple-500" />
                  <span>Be specific in your prompts</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-purple-500" />
                  <span>Provide clear rubric criteria</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-purple-500" />
                  <span>Set realistic word limits</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-purple-500" />
                  <span>Include formatting guidelines</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-purple-500" />
                  <span>Consider time constraints</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EssayQuestionInput;