import React, { useState, useEffect } from 'react';

// components
import { Navbar } from "./Navbar";
import { LoginModal } from './LoginModal';
import { Hero } from "./Hero";
import { ResumeModal } from './ResumeModal';
import { About } from "./About";
import { Skills } from "./Skills";
import { Projects } from "./Projects";
import { ImgModal } from './ImgModal';
import { Certificate } from './Certificate';
import { Footer } from './Footer';

export const Home = () => {
  // login modal
  const [loginModal, setLoginModal] = useState(false);

  // image modal and project image
  const [imgModal, setImgModal] = useState(false);
  const [projectImg, setProjectImg] = useState(null);

  // resume modal
  const [resumeModal, setResumeModal] = useState(false);

  // to hide body scroll for login modal
  useEffect(() => {
    document.body.style.overflow = loginModal ? "hidden" : "auto";
  }, [loginModal]);

  // to hide body scroll for resume modal
  useEffect(() => {
    document.body.style.overflow = resumeModal ? "hidden" : "auto";
  }, [resumeModal]);

  // to hide body scroll for project img modal
  useEffect(() => {
    document.body.style.overflow = imgModal ? "hidden" : "auto";
  }, [imgModal]);

  return (
    <div className="wrapper">
      <div className="background">
        <Navbar setLoginModal={setLoginModal} />
        {loginModal && <LoginModal setLoginModal={setLoginModal} />}

        <Hero setResumeModal={setResumeModal} />
        {resumeModal && (
          <ResumeModal setResumeModal={setResumeModal} resume={null} />
        )}
      </div>

      <About />
      <Skills />
      <Projects setImgModal={setImgModal} setProjectImg={setProjectImg} />
      {imgModal && (
        <ImgModal
          setImgModal={setImgModal}
          setProjectImg={setProjectImg}
          projectImg={projectImg}
        />
      )}
      <Certificate />
      <Footer />
    </div>
  );
};
