import test from 'node:test';import assert from 'node:assert/strict';import {languages,top,activity} from '../src/stats.js';
test('languages exclude forks',()=>assert.deepEqual(languages([{language:'JS'},{language:'Python',fork:true}]),[{name:'JS',count:1,percent:100}]));
test('top sorts stars',()=>assert.equal(top([{stargazers_count:1},{stargazers_count:5}])[0].stargazers_count,5));
test('activity counts latest pushes',()=>assert.equal(activity([{pushed_at:'2026-12-01'}],new Date('2026-12-15')).at(-1)[1],1));