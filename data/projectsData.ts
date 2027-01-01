interface Project {
  title: string
  description: string
  date: string
  href: string
  linkLabel?: string
}

const projectsData: Project[] = [
  {
    title: 'Repo X-Ray',
    description:
      '基於 AG-UI 協定與 CopilotKit 的 GitHub Repo 健檢與導覽 Agent：單次 POST 即時串流四維度審查卡片、X-Ray 執行軌跡、零幻覺路徑驗證與線上 Eval 基準報告。',
    date: '2027-01-02',
    href: 'https://xray.abechen.com',
    linkLabel: 'Live Demo',
  },
  {
    title: '從 Chatbox 到 Copilot',
    description:
      '介紹 AG-UI 協定與 CopilotKit：agent 怎麼即時更新畫面、和 UI 同步狀態，並在需要時停下來等人確認。',
    date: '2026-03-27',
    href: 'https://github.com/abe1272001/agent-frontend-slides',
    linkLabel: 'GitHub',
  },
]

export default projectsData
