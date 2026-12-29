"use client";

import {
  Binary,
  BracketsCurly,
  Devices,
  Fire,
  Lightbulb,
  Palette,
  PlugsConnected,
  RocketLaunch,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react";

const otherSkills = [
  { name: "REST APIs", icon: PlugsConnected, color: "cyan" },
  { name: "JWT", icon: ShieldCheck, color: "purple" },
  { name: "Firebase", icon: Fire, color: "orange" },
  { name: "DSA", icon: Binary, color: "blue" },
  { name: "OOP", icon: BracketsCurly, color: "violet" },
  { name: "UI/UX", icon: Palette, color: "pink" },
  { name: "Responsive Design", icon: Devices, color: "cyan" },
  { name: "Leadership", icon: UsersThree, color: "green" },
  { name: "Problem Solver", icon: Lightbulb, color: "yellow" },
];

export function OtherSkills() {
  return (
    <div className="skills-extra">
      <div className="skills-extra__heading">
        <div className="skills-extra__heading-icon" aria-hidden="true">
          <BracketsCurly size={23} weight="duotone" />
        </div>

        <div>
          <span className="skills-extra__eyebrow">BEYOND THE STACK</span>
          <h3>Other Skills</h3>
        </div>
      </div>

      <ul className="skills-extra__list">
        {otherSkills.map(({ name, icon: Icon, color }) => (
          <li
            className={`skills-extra__chip skills-extra__chip--${color}`}
            key={name}
          >
            <span className="skills-extra__chip-icon" aria-hidden="true">
              <Icon size={18} weight="duotone" />
            </span>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillsQuote() {
  return (
    <div className="skills-quote">
      <div className="skills-quote__content">
        <span className="skills-quote__eyebrow">
          <span aria-hidden="true" />
          THE MISSION
        </span>

        <blockquote>
          “I love turning ideas into real products that make a difference.”
        </blockquote>

        <p className="skills-quote__author">— Nishant Sharma</p>
      </div>

      <div className="skills-quote__visual" aria-hidden="true">
        <span className="skills-quote__orbit skills-quote__orbit--outer" />
        <span className="skills-quote__orbit skills-quote__orbit--inner" />
        <span className="skills-quote__rocket">
          <RocketLaunch size={38} weight="duotone" />
        </span>
      </div>
    </div>
  );
}