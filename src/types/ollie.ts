export type UnitId = 'unit1' | 'unit2' | 'unit3' | 'unit4' | 'unit5' | 'unit6' | 'unit7' | 'unit8';

export type MainTopic = 'vocab' | 'practice' | 'songs_story';

export type GameTab = 'flashlight' | 'bubbles' | 'camera' | 'memory';

export type ModuleKey =
  | 'vocabLearn'
  | 'game1Flashlight'
  | 'game2Bubbles'
  | 'game3Camera'
  | 'game4Memory'
  | 'song1Practice'
  | 'song2Practice'
  | 'storyRetelling';

export interface VocabItem {
  id: number;
  word: string;
  ipa: string;
  partOfSpeech: string;
  englishDef: string;
  vietnamese: string;
  example: string;
  keywordMatch: string;
}

export interface SongVerse {
  id: string;
  label: string;
  emoji: string;
  actionWord: string;
  lines: string[];
}

export interface SongData {
  id: 'song1' | 'song2';
  title: string;
  youtubeId: string;
  subtitle: string;
  verses: SongVerse[];
}

export interface SongQuizItem {
  id: string;
  songId: 'song1' | 'song2';
  prompt: string;
  emoji: string;
  label: string;
  vocabWord: string;
}

export interface StoryScene {
  id: number;
  title: string;
  emojiScene: string;
  actionTag: string;
  targetWord: string;
  lines: string[];
}

export interface UnitConfig {
  id: UnitId;
  shortName: string;
  title: string;
  subtitle: string;
  fullHeader: string;
  vocabVideoId: string;
  vocabItems: VocabItem[];
  songs: SongData[];
  songQuizBySong: Record<'song1' | 'song2', SongQuizItem[]>;
  storyTitle: string;
  storyYoutubeId: string;
  storyScenes: StoryScene[];
  moduleLabels: Record<ModuleKey, string>;
}

export interface ModuleProgress {
  done: boolean;
  score: number;
  mistakes: number;
  attempts: number;
  fastStreaks: number;
}

export type UnitProgress = Record<ModuleKey, ModuleProgress>;

export interface StudentInfo {
  name: string;
  className: string;
}

export interface PolaroidShot {
  id: string;
  word: string;
  timestamp: string;
  fastBonus: boolean;
}

export interface FeedbackState {
  type: 'correct' | 'wrong';
  title: string;
  pointsText: string;
  customNote?: string;
  item: VocabItem;
}

export interface RecordEventPayload {
  module: ModuleKey;
  correct: boolean;
  pointsDelta: number;
  fastStreak?: boolean;
  markDone?: boolean;
}
