interface Project {
  title: string
  description: string
  date: string
  href: string
}

const projectsData: Project[] = [
  {
    title: '從 Chatbox 到 Copilot',
    description:
      '介紹 AG-UI 協定與 CopilotKit：agent 怎麼即時更新畫面、和 UI 同步狀態，並在需要時停下來等人確認。',
    date: '2026-03-27',
    href: 'https://github.com/abe1272001/agent-frontend-slides',
  },
]

export default projectsData
