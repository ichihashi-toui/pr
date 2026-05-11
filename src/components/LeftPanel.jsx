import React from 'react';

export const LeftPanel = ({ category }) => {
    const content = {
        general: { title: 'Toui Ichihashi', text: 'Web Designer' },
        skills: { title: 'Skills', text: '使用できるツール' },
        career: { title: 'Career', text: '経歴' },
        projects: { title: 'Projects', text: '主な制作物' },
        hobbies: { title: 'Hobbies', text: '音楽活動や写真についての記録です。' }
    };

    const current = content[category] || content.general;

    return (
        <div className="side-panel left">
            <div className="content-box">
                <h1>{current.title}</h1>
                <p>{current.text}</p>
            </div>
        </div>
    );
};