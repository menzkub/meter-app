import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [role, setRole] = useState('tech')
  const [device, setDevice] = useState('phone')
  const [theme, setTheme] = useState('default')
  const [darkMode, setDarkMode] = useState(false)
  const [loggedIn, setLoggedIn] = useState(true)

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement
    if (theme !== 'default') {
      root.setAttribute('data-theme', theme)
    } else {
      root.removeAttribute('data-theme')
    }
    if (darkMode) {
      root.setAttribute('data-mode', 'dark')
    } else {
      root.removeAttribute('data-mode')
    }
  }, [theme, darkMode])

  return (
    <div className="stage">
      <div className="stage-inner">
        <DeviceFrame device={device} darkMode={darkMode}>
          {loggedIn ? (
            <Dashboard role={role} />
          ) : (
            <LoginScreen onLogin={() => setLoggedIn(true)} />
          )}
        </DeviceFrame>

        <SidePanel
          role={role}
          setRole={setRole}
          device={device}
          setDevice={setDevice}
          theme={theme}
          setTheme={setTheme}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          loggedIn={loggedIn}
          setLoggedIn={setLoggedIn}
        />
      </div>
    </div>
  )
}

function DeviceFrame({ children, device, darkMode }) {
  if (device === 'phone') {
    return (
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: 402,
            height: 874,
            borderRadius: 50,
            overflow: 'hidden',
            background: darkMode ? '#1c1c1e' : '#fff',
            boxShadow: '0 40px 80px rgba(0,0,0,.22)',
            position: 'relative',
          }}
        >
          {/* Notch */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 200,
              height: 28,
              background: darkMode ? '#000' : '#000',
              borderRadius: '0 0 40px 40px',
              zIndex: 10,
            }}
          />
          {children}
        </div>
        <div
          style={{
            textAlign: 'center',
            marginTop: 14,
            fontSize: 11.5,
            color: 'var(--text-3)',
            fontWeight: 600,
          }}
        >
          iPhone 15 · 402 × 874
        </div>
      </div>
    )
  }

  if (device === 'tablet') {
    return (
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: 820,
            height: 1100,
            borderRadius: 38,
            overflow: 'hidden',
            background: darkMode ? '#1c1c1e' : '#fff',
            boxShadow: '0 40px 80px rgba(0,0,0,.22)',
          }}
        >
          {children}
        </div>
        <div
          style={{
            textAlign: 'center',
            marginTop: 14,
            fontSize: 11.5,
            color: 'var(--text-3)',
            fontWeight: 600,
          }}
        >
          iPad Pro · 820 × 1100
        </div>
      </div>
    )
  }

  // Desktop
  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          width: 1280,
          height: 800,
          borderRadius: 14,
          overflow: 'hidden',
          background: 'var(--bg-card)',
          boxShadow: '0 40px 80px rgba(0,0,0,.18)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Browser chrome */}
        <div
          style={{
            height: 36,
            background: darkMode ? '#1c1f26' : '#e9ecef',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            gap: 8,
            borderBottom: '1px solid rgba(0,0,0,.08)',
          }}
        >
          <div style={{ display: 'flex', gap: 6 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#ff5f57',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#febc2e',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#28c840',
              }}
            />
          </div>
          <div
            style={{
              flex: 1,
              height: 24,
              background: darkMode ? '#0d0f15' : '#fff',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              padding: '0 10px',
              fontSize: 11.5,
              color: darkMode ? '#8a92a3' : '#6B7A90',
              fontFamily: 'var(--font-mono)',
              marginLeft: 24,
              marginRight: 120,
            }}
          >
            🔒 inspection.pea.co.th/admin
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
      </div>
      <div
        style={{
          textAlign: 'center',
          marginTop: 14,
          fontSize: 11.5,
          color: 'var(--text-3)',
          fontWeight: 600,
        }}
      >
        Desktop · 1280 × 800
      </div>
    </div>
  )
}

function LoginScreen({ onLogin }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        background: 'var(--bg)',
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          background: 'var(--primary)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
          color: '#fff',
          fontSize: 28,
        }}
      >
        ⚡
      </div>
      <h1 style={{ margin: '0 0 10px', fontSize: 24, color: 'var(--text)' }}>
        U_Cube
      </h1>
      <p style={{ margin: '0 0 30px', color: 'var(--text-2)' }}>
        ระบบจัดการจดหน่วยมิเตอร์
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          onLogin()
        }}
        style={{ width: '100%', maxWidth: 300 }}
      >
        <input
          type="text"
          placeholder="ชื่อผู้ใช้"
          style={{
            width: '100%',
            padding: 12,
            marginBottom: 12,
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            fontSize: 14,
            fontFamily: 'inherit',
          }}
        />
        <input
          type="password"
          placeholder="รหัสผ่าน"
          style={{
            width: '100%',
            padding: 12,
            marginBottom: 20,
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            fontSize: 14,
            fontFamily: 'inherit',
          }}
        />
        <button
          type="submit"
          style={{
            width: '100%',
            padding: 12,
            background: 'var(--primary)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--radius)',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          เข้าสู่ระบบ
        </button>
      </form>
    </div>
  )
}

function Dashboard({ role }) {
  const tabs = [
    { id: 'home', label: '🏠 หน้าหลัก' },
    { id: 'orders', label: '📋 ใบสั่งงาน' },
    { id: 'map', label: '🗺 แผนที่' },
    { id: 'damaged', label: '⚠️ ชำรุด' },
    { id: 'report', label: '📊 รายงาน' },
  ]

  const [activeTab, setActiveTab] = useState('home')

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg)',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px 16px 12px',
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            background: 'var(--primary)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 18,
          }}
        >
          ⚡
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>
            สวัสดี!
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-2)' }}>
            {role === 'tech' && 'พนักงานช่าง'}
            {role === 'accountant' && 'พนักงานบัญชี'}
            {role === 'operator' && 'ผู้ปฏิบัติงาน'}
            {role === 'admin' && 'Admin'}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        <Card title={`${activeTab} tab`}>
          <p style={{ color: 'var(--text-2)' }}>
            บทบาท: <strong>{role}</strong>
          </p>
          <p style={{ color: 'var(--text-2)', marginTop: 8 }}>
            💡 นี่คือ placeholder แสดงโครงสร้างแอป
          </p>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 8,
          padding: '8px',
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--border)',
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '8px',
              background:
                activeTab === tab.id ? 'var(--primary)' : 'var(--bg-sub)',
              color:
                activeTab === tab.id ? '#fff' : 'var(--text-2)',
              border: 'none',
              borderRadius: 'var(--radius)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Card({ title, children }) {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: 16,
        marginBottom: 12,
      }}
    >
      {title && (
        <h2 style={{ margin: '0 0 12px', fontSize: 16, color: 'var(--text)' }}>
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}

function SidePanel({
  role,
  setRole,
  device,
  setDevice,
  theme,
  setTheme,
  darkMode,
  setDarkMode,
  loggedIn,
  setLoggedIn,
}) {
  return (
    <div
      style={{
        width: 280,
        padding: '20px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        color: 'var(--text)',
      }}
    >
      <Card title="👤 บทบาท">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            width: '100%',
            padding: 8,
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            fontSize: 13,
            fontFamily: 'inherit',
          }}
        >
          <option value="tech">พนักงานช่าง</option>
          <option value="accountant">พนักงานบัญชี</option>
          <option value="operator">ผู้ปฏิบัติงาน</option>
          <option value="admin">Admin</option>
        </select>
      </Card>

      <Card title="📱 อุปกรณ์">
        {['phone', 'tablet', 'desktop'].map((d) => (
          <label
            key={d}
            style={{
              display: 'block',
              marginBottom: 8,
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            <input
              type="radio"
              value={d}
              checked={device === d}
              onChange={(e) => setDevice(e.target.value)}
              style={{ marginRight: 8 }}
            />
            {d === 'phone' && 'มือถือ'}
            {d === 'tablet' && 'แท็บเล็ต'}
            {d === 'desktop' && 'Desktop'}
          </label>
        ))}
      </Card>

      <Card title="🎨 ธีม">
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          style={{
            width: '100%',
            padding: 8,
            marginBottom: 12,
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            fontSize: 13,
            fontFamily: 'inherit',
          }}
        >
          <option value="default">PEA Navy</option>
          <option value="indigo">Indigo</option>
          <option value="violet">Violet</option>
          <option value="emerald">Emerald</option>
        </select>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
          />
          <span style={{ fontSize: 13 }}>โหมดมืด</span>
        </label>
      </Card>

      <Card>
        <button
          onClick={() => setLoggedIn(false)}
          style={{
            width: '100%',
            padding: 10,
            background: 'var(--bad)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--radius)',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          🚪 ออกจากระบบ
        </button>
      </Card>

      <div style={{ fontSize: 11, color: 'var(--text-3)', padding: '0 8px' }}>
        <strong>ลิ่ว v1.0</strong>
        <p>ระบบจัดการจดหน่วยมิเตอร์ PEA</p>
      </div>
    </div>
  )
}

export default App
