import React from 'react';
import Head from 'next/head';
import WeatherComponent from './components/weather';

export default function Hello() {
  return (
    <div>
      <Head>
        <title>Hello Next.js</title>
      </Head>
      <h1>Hello World!</h1>
      <WeatherComponent weather="Sunny" />
    </div>
  );
}
