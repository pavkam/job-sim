/** Finds effects by words, and puts them under their topics. */
import { shortTitle } from '../provenance/words';
import type { SaidEffect } from './effects';
import { TOPICS, topicOf } from './topics';

const topicName = (id: string) => TOPICS.find(topic => topic.id === topicOf(id))?.name ?? '';

/** Every word that was typed stands in the sentence, in the name of its topic or in that of a study. */
export function found({ id, sentence, effect: { sources } }: SaidEffect, typed: string): boolean {
  const text = [sentence, topicName(id), ...sources.map(shortTitle)].join(' ').toLowerCase();
  return typed
    .toLowerCase()
    .split(/\s+/)
    .every(word => text.includes(word));
}

export const inTopics = (effects: readonly SaidEffect[]) =>
  TOPICS.map(topic => ({
    ...topic,
    effects: effects.filter(({ id }) => topicOf(id) === topic.id),
  })).filter(topic => topic.effects.length > 0);
