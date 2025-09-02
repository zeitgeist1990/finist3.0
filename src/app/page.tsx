'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Mic, Phone, Database, Brain, Shield, Clock, MapPin, Users, AlertTriangle, Home, MessageSquare, CheckCircle, Target, Heart } from 'lucide-react';

export default function FinistDemo() {
  const [isRecording, setIsRecording] = useState(false);
  const [callProgress, setCallProgress] = useState(0);
  const [activeDemo, setActiveDemo] = useState('overview');
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [detectedAddress, setDetectedAddress] = useState('');
  const [callType, setCallType] = useState('');
  const [dialogProgress, setDialogProgress] = useState(0);
  const [detectedEmotion, setDetectedEmotion] = useState('');
  const [emotionConfidence, setEmotionConfidence] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Демонстрационные данные
  const features = [
    {
      icon: <Mic className="h-6 w-6" />,
      title: "Распознавание речи",
      description: "T-one Streaming CTC-based ASR pipeline для распознавания русской речи в реальном времени"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "ИИ-анализ",
      description: "Анализ контекста вызова и определение уровня срочности"
    },
    {
      icon: <Home className="h-6 w-6" />,
      title: "Распознавание адресов",
      description: "Автоматическое извлечение и валидация адресов в реальном времени"
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Детерминированный диалог",
      description: "Контроль вопросов и обеспечение полного сбора информации"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Распознавание эмоций",
      description: "Анализ эмоционального состояния звонящего для оценки срочности"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Классификация вызовов",
      description: "Автоматическое определение типа и категории экстренной ситуации"
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "База знаний",
      description: "Мгновенный доступ к базе знаний и протоколам действий"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Поддержка решений",
      description: "Рекомендации по действиям в экстренных ситуациях"
    }
  ];

  const demoScenarios = [
    {
      id: 'medical',
      title: 'Медицинский вызов',
      description: 'Вызов скорой помощи',
      icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
      urgency: 'Высокий',
      transcript: 'Алло, это скорая? У меня бабушка плохо себя чувствует, ей трудно дышать, давление упало...',
      aiResponse: 'Обнаружен медицинский вызов. Рекомендуется: 1) Уточнить адрес и точное местоположение 2) Запросить возраст пациента 3) Узнать о хронических заболеваниях 4) Дать инструкции по первой помощи до приезда скорой'
    },
    {
      id: 'fire',
      title: 'Пожар',
      description: 'Сообщение о возгорании',
      icon: <AlertTriangle className="h-5 w-5 text-orange-500" />,
      urgency: 'Критический',
      transcript: 'Горит квартира на пятом этаже! Дым идет, люди на балконе! Адрес: улица Ленина, дом 15, квартира 52!',
      aiResponse: 'Обнаружен вызов о пожаре. Критическая ситуация! Рекомендуется: 1) Немедленно отправить пожарные расчеты 2) Вызвать скорую помощь 3) Уточнить количество людей в здании 4) Проверить наличие детей и пожилых'
    },
    {
      id: 'traffic',
      title: 'ДТП',
      description: 'Дорожно-транспортное происшествие',
      icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
      urgency: 'Средний',
      transcript: 'Произошло ДТП на перекрестке, две машины столкнулись, люди пострадали, нужна помощь!',
      aiResponse: 'Обнаружено ДТП. Рекомендуется: 1) Отправить патруль ДПС и скорую помощь 2) Уточнить количество пострадавших 3) Запросить информацию о блокировке дороги 4) Координировать экстренные службы'
    }
  ];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        processAudio(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      
      // Симуляция прогресса
      const interval = setInterval(() => {
        setCallProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            stopRecording();
            return 100;
          }
          return prev + 10;
        });
      }, 500);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const processAudio = async (audioBlob: Blob) => {
    setIsProcessing(true);
    
    // Симуляция обработки аудио и генерации ответа ИИ
    setTimeout(() => {
      const demoTranscript = "Алло, это служба 112? У нас на улице Ленина, дом 15, квартира 52 произошла авария, машина перевернулась, люди внутри! Помогите, срочно!";
      setTranscript(demoTranscript);
      
      // Демонстрация распознавания адреса
      const address = "ул. Ленина, д. 15, кв. 52";
      setDetectedAddress(address);
      
      // Демонстрация классификации типа вызова
      const type = "ДТП с пострадавшими";
      setCallType(type);
      
      // Демонстрация прогресса детерминированного диалога
      setDialogProgress(75);
      
      // Демонстрация распознавания эмоций
      const emotions = ['Паника', 'Страх', 'Тревога', 'Спокойствие'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      setDetectedEmotion(randomEmotion);
      setEmotionConfidence(Math.floor(Math.random() * 30) + 70); // 70-100%
      
      const demoResponse = `Обнаружено ДТП с пострадавшими. Адрес: ул. Ленина, д. 15, кв. 52\n\nЭмоциональное состояние: ${randomEmotion} (уверенность ${emotionConfidence}%)\n\nРекомендуется:\n1. Отправить экстренные службы (скорая, полиция, МЧС)\n2. Уточнить количество пострадавших\n3. Дать инструкции по первой помощи до приезда служб\n4. Поддерживать звонящего, успокаивать\n5. Координировать действия всех служб\n\nСтатус диалога: Собрано 75% необходимой информации`;
      setAiResponse(demoResponse);
      setIsProcessing(false);
    }, 2000);
  };

  const runDemoScenario = (scenario: typeof demoScenarios[0]) => {
    setActiveDemo('voice');
    setTranscript(scenario.transcript);
    setAiResponse(scenario.aiResponse);
    
    // Демонстрация распознавания адреса для разных сценариев
    if (scenario.id === 'fire') {
      setDetectedAddress("ул. Ленина, д. 15, кв. 52");
      setCallType("Пожар в жилом здании");
      setDialogProgress(90);
      setDetectedEmotion("Паника");
      setEmotionConfidence(95);
    } else if (scenario.id === 'medical') {
      setDetectedAddress("ул. Советская, д. 8, кв. 34");
      setCallType("Медицинская помощь");
      setDialogProgress(60);
      setDetectedEmotion("Тревога");
      setEmotionConfidence(87);
    } else if (scenario.id === 'traffic') {
      setDetectedAddress("перекресток ул. Мира и пр. Победы");
      setCallType("ДТП с пострадавшими");
      setDialogProgress(85);
      setDetectedEmotion("Страх");
      setEmotionConfidence(92);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white text-gray-800 shadow-lg border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative w-32 h-32">
                <img 
                  src="/finist-logo.png" 
                  alt="Финист Логотип" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Финист</h1>
                <p className="text-gray-600">ИИ-ассистент для диспетчера колл-центра ПО Система 112/Безопасный город</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-blue-700 text-white">
              Демонстрация возможностей
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeDemo} onValueChange={setActiveDemo} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Обзор</TabsTrigger>
            <TabsTrigger value="features">Возможности</TabsTrigger>
            <TabsTrigger value="voice">Голосовой ассистент</TabsTrigger>
            <TabsTrigger value="scenarios">Сценарии</TabsTrigger>
            <TabsTrigger value="analytics">Аналитика</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">
                Интеллектуальная поддержка диспетчеров Системы 112
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Финист - передовая ИИ-система, разработанная для повышения эффективности работы диспетчеров 
                экстренных служб. Система обеспечивает интеллектуальную поддержку на всех этапах обработки вызовов.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Ключевые преимущества
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium">Сокращение времени обработки</p>
                      <p className="text-sm text-gray-600">До 40% быстрее за счет автоматизации рутинных задач</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Brain className="h-4 w-4 text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium">Повышение точности</p>
                      <p className="text-sm text-gray-600">Снижение ошибок классификации на 65%</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-4 w-4 text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium">Стандартизация процессов</p>
                      <p className="text-sm text-gray-600">Единые протоколы действий для всех ситуаций</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Технологии
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>T-one Streaming ASR</span>
                    <Badge variant="outline">95% точность</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Анализ тональности</span>
                    <Badge variant="outline">Реальное время</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Машинное обучение</span>
                    <Badge variant="outline">Deep Learning</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Интеграция с 112</span>
                    <Badge variant="outline">Полная</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Features Tab */}
          <TabsContent value="features" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">
                Продвинутые возможности ИИ-ассистента Финист
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Узнайте о передовых технологиях, которые делают Финиста незаменимым инструментом для диспетчеров Системы 112
              </p>
            </div>

            {/* Address Recognition */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Home className="h-8 w-8 text-blue-600" />
                  Распознавание адресов в реальном времени
                </CardTitle>
                <CardDescription className="text-lg">
                  Автоматическое извлечение и валидация адресной информации из речи звонящего
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Ключевые возможности:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Извлечение адресов из естественной речи</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Автоматическая валидация и геокодирование</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Подтверждение адреса с диспетчером</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Интеграция с картографическими сервисами</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Преимущества:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Clock className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Сокращение времени сбора адреса на 60%</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Снижение ошибок в адресах на 85%</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Точное определение местоположения</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <Alert>
                  <AlertDescription>
                    <strong>Пример работы:</strong> При фразе "У нас на улице Ленина, дом пятнадцать, квартира пятьдесят два горит!" 
                    система автоматически извлечет адрес "ул. Ленина, д. 15, кв. 52", провалидирует его и отобразит на карте.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Deterministic Dialogue */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <MessageSquare className="h-8 w-8 text-blue-600" />
                  Отслеживание детерминированного диалога
                </CardTitle>
                <CardDescription className="text-lg">
                  Интеллектуальный контроль вопросов и обеспечение полного сбора информации
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Функциональность:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Отслеживание обязательных вопросов</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Визуализация прогресса сбора информации</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Умные подсказки для диспетчера</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                        <span>Адаптация под тип экстренной ситуации</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Результаты:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Target className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>100% сбор необходимой информации</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Clock className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Стандартизация процесса обработки</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Brain className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Снижение человеческого фактора</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Прогресс диалога для разных типов вызовов:</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Медицинский вызов</span>
                        <span>Ключевые вопросы: адрес, состояние, возраст, хронические заболевания</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Пожар</span>
                        <span>Ключевые вопросы: адрес, этаж, наличие людей, источник возгорания</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>ДТП</span>
                        <span>Ключевые вопросы: адрес, количество пострадавших, тяжесть, блокировка дороги</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emotion Recognition */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Heart className="h-8 w-8 text-red-600" />
                  Распознавание эмоций
                </CardTitle>
                <CardDescription className="text-lg">
                  Анализ эмоционального состояния звонящего для оценки срочности и серьезности ситуации
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Определяемые эмоции:</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div>
                          <p className="font-medium text-red-800">Паника</p>
                          <p className="text-sm text-red-600">Крайняя степень тревоги, требует немедленного внимания</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <div>
                          <p className="font-medium text-orange-800">Страх</p>
                          <p className="text-sm text-orange-600">Высокая тревожность, возможна угроза жизни</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div>
                          <p className="font-medium text-yellow-800">Тревога</p>
                          <p className="text-sm text-yellow-600">Умеренная обеспокоенность, требует внимания</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="font-medium text-green-800">Спокойствие</p>
                          <p className="text-sm text-green-600">Контролируемое состояние, четкое изложение</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Технологии анализа:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Brain className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                        <span>Анализ тональности и интонации речи</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Target className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                        <span>Определение темпа речи и пауз</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                        <span>Анализ частотных характеристик голоса</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Heart className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                        <span>Многоуровневая валидация эмоций</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Влияние на приоритизацию вызовов:</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-red-700 mb-2">Высокий приоритет:</h5>
                      <ul className="text-sm space-y-1">
                        <li>• Паника - немедленная отправка всех служб</li>
                        <li>• Страх - повышенное внимание к деталям</li>
                        <li>• Плач ребенка - экстренный приоритет</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-blue-700 mb-2">Стандартный приоритет:</h5>
                      <ul className="text-sm space-y-1">
                        <li>• Тревога - стандартная обработка</li>
                        <li>• Спокойствие - рутинная процедура</li>
                        <li>• Раздражение - дополнительная оценка</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Точность распознавания:</h4>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Паника/Страх</span>
                          <span>94%</span>
                        </div>
                        <Progress value={94} className="w-full" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Тревога</span>
                          <span>89%</span>
                        </div>
                        <Progress value={89} className="w-full" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Спокойствие</span>
                          <span>92%</span>
                        </div>
                        <Progress value={92} className="w-full" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Преимущества для диспетчера:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Clock className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Быстрая оценка серьезности ситуации</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Адаптация стиля общения под звонящего</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Target className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Приоритизация экстренных вызовов</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Brain className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Снижение человеческого фактора</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Call Type Recognition */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Target className="h-8 w-8 text-blue-600" />
                  Распознавание типов вызовов
                </CardTitle>
                <CardDescription className="text-lg">
                  Автоматическая классификация экстренных ситуаций с высокой точностью
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-red-800">Критические</h4>
                    <p className="text-sm text-red-600">Пожары, ДТП с пострадавшими, угроза жизни</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-orange-800">Высокие</h4>
                    <p className="text-sm text-orange-600">Медицинские вызовы, преступления, аварии</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-yellow-800">Средние</h4>
                    <p className="text-sm text-yellow-600">Коммунальные проблемы, справки, консультации</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Технологии классификации:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Brain className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Машинное обучение и NLP</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Target className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Анализ ключевых слов и контекста</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span>Многоуровневая валидация</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Точность классификации:</h4>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Медицинские вызовы</span>
                          <span>96%</span>
                        </div>
                        <Progress value={96} className="w-full" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Пожары и ЧС</span>
                          <span>94%</span>
                        </div>
                        <Progress value={94} className="w-full" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>ДТП и аварии</span>
                          <span>92%</span>
                        </div>
                        <Progress value={92} className="w-full" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Правонарушения</span>
                          <span>89%</span>
                        </div>
                        <Progress value={89} className="w-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Voice Assistant Tab */}
          <TabsContent value="voice" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mic className="h-5 w-5" />
                    Голосовой интерфейс
                  </CardTitle>
                  <CardDescription>
                    Демонстрация работы голосового ассистента в реальном времени
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <Button
                      onClick={isRecording ? stopRecording : startRecording}
                      disabled={isProcessing}
                      className={`w-full ${isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                    >
                      {isRecording ? (
                        <>
                          <div className="w-4 h-4 bg-white rounded-full mr-2 animate-pulse" />
                          Остановить запись
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4 mr-2" />
                          Начать демонстрацию
                        </>
                      )}
                    </Button>
                  </div>

                  {callProgress > 0 && callProgress < 100 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Обработка вызова</span>
                        <span>{callProgress}%</span>
                      </div>
                      <Progress value={callProgress} className="w-full" />
                    </div>
                  )}

                  {isProcessing && (
                    <Alert>
                      <AlertDescription className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                        ИИ анализирует обращение...
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              <div className="space-y-4">
                {transcript && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Распознанная речь</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-800">{transcript}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {detectedAddress && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Home className="h-5 w-5 text-blue-600" />
                        Распознанный адрес
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <p className="text-green-800 font-medium">{detectedAddress}</p>
                        <p className="text-green-600 text-sm mt-1">Адрес валидирован и геокодирован</p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {detectedEmotion && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Heart className="h-5 w-5 text-red-600" />
                        Эмоциональное состояние
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-red-800 font-medium text-lg">{detectedEmotion}</p>
                          <Badge variant="outline" className="bg-red-100 text-red-800 border-red-300">
                            {emotionConfidence}%
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <Progress value={emotionConfidence} className="w-full" />
                          <p className="text-red-600 text-sm">
                            {emotionConfidence >= 90 && "Высокая уверенность в определении эмоции"}
                            {emotionConfidence >= 75 && emotionConfidence < 90 && "Средняя уверенность в определении эмоции"}
                            {emotionConfidence < 75 && "Низкая уверенность, требуется дополнительный анализ"}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {callType && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Target className="h-5 w-5 text-blue-600" />
                        Тип вызова
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <p className="text-blue-800 font-medium">{callType}</p>
                        <p className="text-blue-600 text-sm mt-1">Классификация выполнена с точностью 94%</p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {dialogProgress > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-blue-600" />
                        Прогресс диалога
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Сбор информации</span>
                          <span>{dialogProgress}%</span>
                        </div>
                        <Progress value={dialogProgress} className="w-full" />
                        <div className="text-sm text-gray-600">
                          {dialogProgress < 50 && "Необходимо уточнить адрес и детали происшествия"}
                          {dialogProgress >= 50 && dialogProgress < 80 && "Основная информация собрана, требуются уточнения"}
                          {dialogProgress >= 80 && "Информация практически полна, можно отправлять службы"}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {aiResponse && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Brain className="h-5 w-5 text-blue-600" />
                        Рекомендации ИИ-ассистента
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-gray-800 whitespace-pre-line">{aiResponse}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Scenarios Tab */}
          <TabsContent value="scenarios" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-blue-900 mb-2">Типовые сценарии</h2>
              <p className="text-gray-600">Демонстрация работы системы в различных экстренных ситуациях</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {demoScenarios.map((scenario) => (
                <Card key={scenario.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      {scenario.icon}
                      <Badge variant={scenario.urgency === 'Критический' ? 'destructive' : 
                                   scenario.urgency === 'Высокий' ? 'default' : 'secondary'}>
                        {scenario.urgency}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{scenario.title}</CardTitle>
                    <CardDescription>{scenario.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => runDemoScenario(scenario)}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      Запустить демонстрацию
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Обработано вызовов
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12,847</div>
                  <p className="text-xs text-green-600">+12% от прошлого месяца</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Среднее время ответа
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8.3с</div>
                  <p className="text-xs text-green-600">-2.1с улучшение</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Точность классификации
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94.7%</div>
                  <p className="text-xs text-green-600">+3.2% улучшение</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Удовлетворенность граждан
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.8/5</div>
                  <p className="text-xs text-green-600">+0.3 улучшение</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Производительность системы</CardTitle>
                <CardDescription>
                  Ключевые показатели эффективности ИИ-ассистента Финист
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Скорость обработки вызовов</span>
                    <span>87%</span>
                  </div>
                  <Progress value={87} className="w-full" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Точность распознавания речи</span>
                    <span>95%</span>
                  </div>
                  <Progress value={95} className="w-full" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Релевантность рекомендаций</span>
                    <span>92%</span>
                  </div>
                  <Progress value={92} className="w-full" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Снижение нагрузки на диспетчеров</span>
                    <span>78%</span>
                  </div>
                  <Progress value={78} className="w-full" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-gray-600 py-6 mt-12 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © 2024 Финист - ИИ-ассистент для Системы 112/Безопасный город. Разработано с использованием технологий ГК Протей.
          </p>
        </div>
      </footer>
    </div>
  );
}