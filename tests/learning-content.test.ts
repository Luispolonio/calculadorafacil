import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../lib/catalog';
import { learningContent } from '../lib/learning-content';
import { solve } from '../lib/math-engine';
import { generateExercise } from '../lib/practice';

for (const tool of catalog) {
  test(`Lección completa y ejemplo resoluble: ${tool.slug}`, () => {
    const content = learningContent[tool.slug];
    assert.ok(content, `Falta contenido para ${tool.slug}`);
    assert.ok(content.purpose.length > 100);
    assert.ok(content.reasoning.length > 200);
    assert.ok(content.pitfall.length > 60);
    const quiz = content.checkpoint;
    assert.equal(quiz.options.filter(answer => answer === quiz.answer).length, 1);
    assert.equal(new Set(quiz.options).size, quiz.options.length);
    assert.ok(quiz.explanation && quiz.hint);
    const example = solve(tool.slug, Object.fromEntries(tool.fields.map(field => [field.key, field.value])));
    assert.ok((example.workedSteps?.length ?? 0) >= 4);
    for (let i = 0; i < 10; i++) {
      const exercise = generateExercise(tool.slug, 'Inicial');
      assert.ok(exercise.options.includes(exercise.correct));
      assert.equal(new Set(exercise.options).size, exercise.options.length);
      assert.ok(exercise.explanation.length > 10);
    }
  });
}
