import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { BackToHomeButton } from '../components/BackToHomeButton';
import { APPS, type AppEntry } from '../data/apps';

export function HomePage() {
  const navigate = useNavigate();

  // 可切换的背景图片列表（位于 public/assets/images/backgrounds）
  const backgrounds = ['bg.png', 'bg1.png', 'bg2.png', 'bg3.png', 'bg4.png', 'bg5.png', 'bg6.png', 'bg7.png', 'bg8.png', 'bg9.png'];
  const [bgIndex, setBgIndex] = useState<number>(() => backgrounds.indexOf('bg8.png'));

  // 站内页面用前端路由，外部站点整页跳转
  const openApp = (app: AppEntry) => {
    if (app.url.startsWith('/')) navigate(app.url);
    else window.location.href = app.url;
  };

  return (
    <div className="min-h-screen" style={{
      backgroundColor: '#f2f2f2',
      backgroundImage: `url("/assets/images/backgrounds/${backgrounds[bgIndex]}")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'top',
      backgroundSize: 'cover',
      backgroundAttachment: 'fixed',
      margin: 0,
      fontFamily: 'FWQingYin, Arial, sans-serif'
    }}>

      <BackToHomeButton />

      <div className="home-content">

      {/* Title */}
      <div className="flex justify-center" style={{
        color: 'rgb(53, 53, 53)',
        fontFamily: 'FWQingYin, Arial, sans-serif',
        fontSize: 'x-large',
        textShadow: 'darkgray 1px 1px 1px'
      }}>
  <h1>Tounet 5.5.1 202605</h1>
      </div>

      {/* Switch and Login */}
        <div className="text-right px-4 mb-4">
          <div className="inline-flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setBgIndex(i => (i + 1) % backgrounds.length)}
              title="切换背景"
              aria-label="切换主页背景"
            >
              ♻️
            </Button>
          </div>
      </div>

      {/* Basic Functions */}
      <div className="flex justify-center" style={{
        color: 'rgb(53, 53, 53)',
        fontFamily: 'FWQingYin, Arial, sans-serif',
        fontSize: 'large'
      }}>
        <h3>应用列表</h3>
      </div>
      
      <div 
        className="app-container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '20px',
          padding: '20px',
          justifyContent: 'center',
          alignItems: 'center',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255, 255, 255, 0.5)',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
          margin: '0 auto',
          maxWidth: '95vw'
        }}
      >
        {APPS.map((app, index) => (
          <div
            key={index}
            className="app-button"
            onClick={() => openApp(app)}
            title={app.description}
            style={{
              margin: '10px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '10px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '16px',
              fontWeight: 'bold',
              textAlign: 'center',
              padding: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(5px)',
              WebkitBackdropFilter: 'blur(5px)',
              boxShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)',
              flexDirection: 'row',
            }}
          >
            <span style={{ fontSize: '20px', marginRight: '10px' }}>
              {app.emoji}
            </span>
            <span>{app.name}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        position: 'fixed',
        bottom: '10px',
        right: '10px',
        fontSize: '12px',
        textAlign: 'right'
      }}>
        <span style={{ color: 'green', cursor: 'pointer' }}>powered by Gemini 3 Pro</span> | 
        <span style={{ color: 'green' }}> 仅供个人学习使用，备案号：</span> | 
        <span style={{ color: 'green', cursor: 'pointer' }} onClick={() => navigate('/about')}>关于🔗</span> | 
        <span style={{ color: 'green', cursor: 'pointer' }} onClick={() => navigate('/license')}>LICENSE🔗</span> | 
        <span style={{ color: 'green', cursor: 'pointer' }} onClick={() => navigate('/announcements')}>公告🔗</span>
      </div>
      </div>
    </div>
  );
}
