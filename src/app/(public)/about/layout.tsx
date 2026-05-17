import { FC } from 'react';

interface IProps {
  children: React.ReactNode;
}
/// this layout is for about page, it will be used in about page and it will not have header and footer, it will only have the content of the about page and we create for all pages the same layout to make it easier to maintain and to make it more consistent and we can change the layout of all pages by changing this layout and we can also add some common components like page title or breadcrumbs in this layout and we can also add some common styles in this layout and we can also add some common logic in this layout like authentication or authorization or any other logic that we want to apply to all pages that use this layout.
const AboutLayout: FC<IProps> = ({ children }) => {
  return (
        <section>{children}</section>
);
}

export default AboutLayout;