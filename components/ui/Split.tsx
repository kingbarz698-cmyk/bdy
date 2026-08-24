import React from 'react';
import { Grid } from './Grid';

export function Split({ 
  media, 
  content, 
  reverse = false,
  className = ''
}: { 
  media: React.ReactNode; 
  content: React.ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <Grid className={className}>
      <div className={`col-span-4 md:col-span-8 lg:col-span-5 ${reverse ? 'lg:order-last lg:col-start-8' : 'lg:col-start-1'}`}>
        {media}
      </div>
      <div className={`col-span-4 md:col-span-8 lg:col-span-5 flex flex-col justify-center ${reverse ? 'lg:order-first lg:col-start-2' : 'lg:col-start-7'}`}>
        {content}
      </div>
    </Grid>
  );
}
