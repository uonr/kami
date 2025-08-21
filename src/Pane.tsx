interface Props {
  children: React.ReactNode;
}

export const Pane = ({ children }: Props) => {
  return <div className="bg-white rounded-[2px] p-1 shadow">{children}</div>;
};
