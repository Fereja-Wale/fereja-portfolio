import React from 'react';
import introduction from '../images/introduction.png';
import htmlcss from '../images/htmlcss.png';
import javascript from '../images/javascript.png';
import versioncontrol from '../images/versioncontrol.png';
import reactbasics from '../images/reactbasics.png';

export const Certificate = () => {
  return (
    <div className='section-box'>
      <h3 className='section-heading'>Certificates</h3>
      <h2 className='tagline'>
        Meta Front-End Developer Professional
        <span className='color'> Certificate</span>
      </h2>
      <div className='certificate'>
        <img src={introduction} alt='Meta Introduction to Front-End Development Certificate' />
      </div>
      <div className='certificate'>
        <img src={htmlcss} alt='Meta HTML and CSS in Depth Certificate' />
      </div>
      <br />
      <div className='certificate'>
        <img src={javascript} alt='Meta Programming with JavaScript Certificate' />
      </div>
      <br />
      <div className='certificate'>
        <img src={versioncontrol} alt='Meta Version Control Certificate' />
      </div>
      <br />
      <div className='certificate'>
        <img src={reactbasics} alt='Meta React Basics Certificate' />
      </div>
    </div>
  );
};
