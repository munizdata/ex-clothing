export function Mark() {
  return <svg viewBox="0 0 94 46" fill="currentColor" aria-hidden="true" className="mark">
    <path d="M6 1h40l-1.6 10H18l-1 7h23l-1.5 9h-23l-1 8H41l-1.6 10H0zM43 1h15l8.4 13L78 1h15L73 23l14 22H71.5l-8.3-13.6L51 45H36l20.5-22.8z"/>
  </svg>;
}
const lines = {
  arrow:'M3 12h18m-7-7 7 7-7 7', back:'M21 12H3m7-7-7 7 7 7', up:'M5 19 19 5M6 5h13v13',
  heart:'M12 21 3.8 13C-3 5.2 7.6-1 12 6.7 16.4-1 27 5.2 20.2 13Z',
  bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  menu:'M2 8h20M2 16h20', close:'M5 5l14 14M19 5 5 19', plus:'M4 12h16M12 4v16', minus:'M4 12h16',
  chat:'M21 11.5a9 9 0 0 1-9 9 11 11 0 0 1-4-.8L3 21l1.2-5A9 9 0 1 1 21 11.5Z',
  tick:'M3 13l6 6L21 5', zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5M7 10.5h7m-3.5-3.5v7'
};
export default function Icon({name, size=21, filled=false}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={lines[name]}/></svg>;
}

