'use client';

import { useState } from 'react';
import { Brain, BookOpen, FileText, TrendingUp, CheckCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguageStore } from '@/lib/language-store';

interface ElectiveSubject {
  id: string;
  name: string;
  grade: number;
}

interface Course {
  id: string;
  name: string;
  completed: boolean;
  score?: number;
}

interface TestResult {
  id: string;
  testName: string;
  score: number;
  category: string;
}

interface CapabilityMap {
  technical: number;
  analytical: number;
  creative: number;
  communication: number;
  leadership: number;
}

export default function StudentAnalysisPage() {
  const { language, t } = useLanguageStore();
  const [electiveSubjects, setElectiveSubjects] = useState<ElectiveSubject[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [capabilityMap, setCapabilityMap] = useState<CapabilityMap | null>(null);
  const [processing, setProcessing] = useState(false);

  const translations: { [key: string]: { en: string; ru: string; kk: string } } = {
    title: { en: 'Student Capability Analysis', ru: 'Анализ способностей студентов', kk: 'Студенттердің қабілеттерін талдау' },
    subtitle: { en: 'Build your psychometric model and capability map', ru: 'Постройте свою психометрическую модель и карту способностей', kk: 'Психометриялық модель мен қабілет картасын құрыңыз' },
    electives: { en: 'Elective Subjects', ru: 'Факультативные предметы', kk: 'Таңдаулы пәндер' },
    courses: { en: 'Completed Courses', ru: 'Пройденные курсы', kk: 'Аяқталған курстар' },
    tests: { en: 'Professional Tests', ru: 'Профессиональные тесты', kk: 'Кәсіби тесттер' },
    analyze: { en: 'Analyze Capabilities', ru: 'Проанализировать способности', kk: 'Қабілеттерді талдау' },
    capabilityMap: { en: 'Your Capability Map', ru: 'Ваша карта способностей', kk: 'Сіздің қабілет картаңыз' },
    addSubject: { en: 'Add Subject', ru: 'Добавить предмет', kk: 'Пән қосу' },
    addCourse: { en: 'Add Course', ru: 'Добавить курс', kk: 'Курс қосу' },
    addTest: { en: 'Add Test Result', ru: 'Добавить результат теста', kk: 'Тест нәтижесін қосу' },
    technical: { en: 'Technical Skills', ru: 'Технические навыки', kk: 'Техникалық дағдылар' },
    analytical: { en: 'Analytical Thinking', ru: 'Аналитическое мышление', kk: 'Аналитикалық ойлау' },
    creative: { en: 'Creativity', ru: 'Креативность', kk: 'Шығармашылық' },
    communication: { en: 'Communication', ru: 'Коммуникация', kk: 'Байланыс' },
    leadership: { en: 'Leadership', ru: 'Лидерство', kk: 'Көшбасшылық' },
  };

  const getTranslation = (key: string) => translations[key]?.[language] || translations[key]?.en || key;

  const analyzeCapabilities = () => {
    setProcessing(true);
    
    // Simulate analysis process
    setTimeout(() => {
      // Calculate capability scores based on inputs
      const technical = Math.min(100, 
        (electiveSubjects.reduce((sum, s) => sum + s.grade, 0) / Math.max(electiveSubjects.length, 1)) * 10 +
        (courses.filter(c => c.completed).length * 15) +
        (testResults.filter(t => t.category === 'technical').reduce((sum, t) => sum + t.score, 0) / Math.max(testResults.filter(t => t.category === 'technical').length, 1))
      );
      
      const analytical = Math.min(100,
        (testResults.filter(t => t.category === 'analytical').reduce((sum, t) => sum + t.score, 0) / Math.max(testResults.filter(t => t.category === 'analytical').length, 1)) +
        (courses.filter(c => c.completed && c.score && c.score > 80).length * 10)
      );
      
      const creative = Math.min(100,
        (testResults.filter(t => t.category === 'creative').reduce((sum, t) => sum + t.score, 0) / Math.max(testResults.filter(t => t.category === 'creative').length, 1)) +
        (electiveSubjects.filter(s => s.name.toLowerCase().includes('art') || s.name.toLowerCase().includes('design')).length * 15)
      );
      
      const communication = Math.min(100,
        (testResults.filter(t => t.category === 'communication').reduce((sum, t) => sum + t.score, 0) / Math.max(testResults.filter(t => t.category === 'communication').length, 1)) +
        (courses.filter(c => c.completed && c.name.toLowerCase().includes('communication')).length * 20)
      );
      
      const leadership = Math.min(100,
        (testResults.filter(t => t.category === 'leadership').reduce((sum, t) => sum + t.score, 0) / Math.max(testResults.filter(t => t.category === 'leadership').length, 1)) +
        (courses.filter(c => c.completed && c.name.toLowerCase().includes('leadership')).length * 25)
      );

      setCapabilityMap({
        technical: Math.round(technical) || 50,
        analytical: Math.round(analytical) || 50,
        creative: Math.round(creative) || 50,
        communication: Math.round(communication) || 50,
        leadership: Math.round(leadership) || 50,
      });
      
      setProcessing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-800 dark:text-gray-200">{getTranslation('title')}</h1>
          <p className="text-gray-600 dark:text-gray-400">{getTranslation('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            {/* Elective Subjects */}
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="text-primary-600" size={24} />
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{getTranslation('electives')}</h2>
              </div>
              <div className="space-y-3">
                {electiveSubjects.map((subject, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) => {
                        const updated = [...electiveSubjects];
                        updated[index].name = e.target.value;
                        setElectiveSubjects(updated);
                      }}
                      placeholder="Subject name"
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg dark:bg-dark-700 dark:text-white"
                    />
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={subject.grade}
                      onChange={(e) => {
                        const updated = [...electiveSubjects];
                        updated[index].grade = parseInt(e.target.value) || 0;
                        setElectiveSubjects(updated);
                      }}
                      placeholder="Grade"
                      className="w-20 px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg dark:bg-dark-700 dark:text-white"
                    />
                    <button
                      onClick={() => setElectiveSubjects(electiveSubjects.filter((_, i) => i !== index))}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setElectiveSubjects([...electiveSubjects, { id: Date.now().toString(), name: '', grade: 0 }])}
                  className="w-full px-4 py-2 border-2 border-dashed border-gray-300 dark:border-dark-600 rounded-lg text-gray-600 dark:text-gray-400 hover:border-primary-500 hover:text-primary-500"
                >
                  + {getTranslation('addSubject')}
                </button>
              </div>
            </div>

            {/* Courses */}
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="text-primary-600" size={24} />
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{getTranslation('courses')}</h2>
              </div>
              <div className="space-y-3">
                {courses.map((course, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="text"
                      value={course.name}
                      onChange={(e) => {
                        const updated = [...courses];
                        updated[index].name = e.target.value;
                        setCourses(updated);
                      }}
                      placeholder="Course name"
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg dark:bg-dark-700 dark:text-white"
                    />
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={course.score || ''}
                      onChange={(e) => {
                        const updated = [...courses];
                        updated[index].score = parseInt(e.target.value) || undefined;
                        setCourses(updated);
                      }}
                      placeholder="Score"
                      className="w-20 px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg dark:bg-dark-700 dark:text-white"
                    />
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={course.completed}
                        onChange={(e) => {
                          const updated = [...courses];
                          updated[index].completed = e.target.checked;
                          setCourses(updated);
                        }}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Done</span>
                    </label>
                    <button
                      onClick={() => setCourses(courses.filter((_, i) => i !== index))}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setCourses([...courses, { id: Date.now().toString(), name: '', completed: false }])}
                  className="w-full px-4 py-2 border-2 border-dashed border-gray-300 dark:border-dark-600 rounded-lg text-gray-600 dark:text-gray-400 hover:border-primary-500 hover:text-primary-500"
                >
                  + {getTranslation('addCourse')}
                </button>
              </div>
            </div>

            {/* Test Results */}
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="text-primary-600" size={24} />
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{getTranslation('tests')}</h2>
              </div>
              <div className="space-y-3">
                {testResults.map((test, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        value={test.testName}
                        onChange={(e) => {
                          const updated = [...testResults];
                          updated[index].testName = e.target.value;
                          setTestResults(updated);
                        }}
                        placeholder="Test name"
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg dark:bg-dark-700 dark:text-white"
                      />
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={test.score}
                        onChange={(e) => {
                          const updated = [...testResults];
                          updated[index].score = parseInt(e.target.value) || 0;
                          setTestResults(updated);
                        }}
                        placeholder="Score"
                        className="w-20 px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg dark:bg-dark-700 dark:text-white"
                      />
                      <select
                        value={test.category}
                        onChange={(e) => {
                          const updated = [...testResults];
                          updated[index].category = e.target.value;
                          setTestResults(updated);
                        }}
                        className="px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg dark:bg-dark-700 dark:text-white"
                      >
                        <option value="technical">Technical</option>
                        <option value="analytical">Analytical</option>
                        <option value="creative">Creative</option>
                        <option value="communication">Communication</option>
                        <option value="leadership">Leadership</option>
                      </select>
                      <button
                        onClick={() => setTestResults(testResults.filter((_, i) => i !== index))}
                        className="text-red-500 hover:text-red-700"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => setTestResults([...testResults, { id: Date.now().toString(), testName: '', score: 0, category: 'technical' }])}
                  className="w-full px-4 py-2 border-2 border-dashed border-gray-300 dark:border-dark-600 rounded-lg text-gray-600 dark:text-gray-400 hover:border-primary-500 hover:text-primary-500"
                >
                  + {getTranslation('addTest')}
                </button>
              </div>
            </div>

            <button
              onClick={analyzeCapabilities}
              disabled={processing}
              className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  {language === 'ru' ? 'Анализ...' : language === 'kk' ? 'Талдау...' : 'Analyzing...'}
                </>
              ) : (
                <>
                  <TrendingUp size={20} />
                  {getTranslation('analyze')}
                </>
              )}
            </button>
          </div>

          {/* Capability Map */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="text-primary-600" size={24} />
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{getTranslation('capabilityMap')}</h2>
            </div>
            
            {capabilityMap ? (
              <div className="space-y-6">
                {Object.entries(capabilityMap).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {getTranslation(key)}
                      </span>
                      <span className="text-sm font-bold text-primary-600">{value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-dark-600 rounded-full h-3">
                      <div
                        className="bg-primary-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                {language === 'ru' 
                  ? 'Заполните данные и нажмите "Проанализировать способности"'
                  : language === 'kk'
                  ? 'Деректерді толтырып, "Қабілеттерді талдау" батырмасын басыңыз'
                  : 'Fill in the data and click "Analyze Capabilities"'}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

