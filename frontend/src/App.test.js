import { render, screen } from '@testing-library/react';
import Title from './Components/Title/Title';

test('renders a section title', () => {
  render(<Title subTitle="" title="GALLERY" />);
  expect(screen.getByText('GALLERY')).toBeInTheDocument();
});
