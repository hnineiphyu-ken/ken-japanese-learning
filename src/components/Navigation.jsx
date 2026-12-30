import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useActiveLevel } from '../utils/useActiveLevel';
import RubyText from '../utils/RubyText';

export default function Navigation() {
  const { isN4 } = useActiveLevel();
  const location = useLocation();

  // Hide horizontal subnavigation bar on the Landing / Level Selection Portal
  if (location.pathname === '/' || location.pathname === '') {
    return null;
  }

  return (
    <div className="nav-scroller">
      <nav className="main-nav">
        {isN4 ? (
          <>
            <NavLink to="/n4/lessons" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="課" reading="か" className="ruby-compact" /></span> Lessons (26–50)
            </NavLink>
            <NavLink to="/n4/kotoba" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="語" reading="ご" className="ruby-compact" /></span> Kotoba (918 Vocab)
            </NavLink>
            <NavLink to="/n4/quiz" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="問" reading="もん" className="ruby-compact" /></span> Quiz (N4)
            </NavLink>
            <NavLink to="/n5/basics" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="基" reading="き" className="ruby-compact" /></span> N5 Basics
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/n5/hiragana" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp">あ</span> Hiragana
            </NavLink>
            <NavLink to="/n5/katakana" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp">ア</span> Katakana
            </NavLink>
            <NavLink to="/n5/basics" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="基" reading="き" className="ruby-compact" /></span> Basics
            </NavLink>
            <NavLink to="/n5/kotoba" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="語" reading="ご" className="ruby-compact" /></span> Kotoba (Vocab)
            </NavLink>
            <NavLink to="/n5/quiz" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="問" reading="もん" className="ruby-compact" /></span> Quiz
            </NavLink>
            <NavLink to="/n5/lessons" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-jp"><RubyText text="課" reading="か" className="ruby-compact" /></span> Lessons (1–25)
            </NavLink>
          </>
        )}
      </nav>
    </div>
  );
}
