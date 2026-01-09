import React from 'react';

type Props = { name?: string };

const Hello: React.FC<Props> = ({ name = 'friend' }) => <div>Hello, {name}!</div>;

export default Hello;
