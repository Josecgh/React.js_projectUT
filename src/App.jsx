import { use } from 'react';
import './App.css';
import { TwitterFollowCard } from './TwitterFollowCard';

const users = [
  {
    userName: 'JoseLui12799664',
    name: 'Jose Luis',
    isFollowing: true
  },
  {
    userName: 'midudev',
    name: 'Migel Ángel Durán',
    isFollowing: false
  },
  {
    userName:'TMChein',
    name: 'Tomas',
    isFollowing: false
  }
]

export function App() {
  return (
    <section className='App'>
      {
        users.map(({ userName, name, isFollowing }) => (
          <TwitterFollowCard
            key={userName}
            userName={userName}
            initialIsFollowing={isFollowing}
          >
            {name}
          </TwitterFollowCard>
        ))
      }
    </section>
  )
}