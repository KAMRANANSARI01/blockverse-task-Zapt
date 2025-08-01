import RootLayout from "./RootLayout";
import HomePage from "./HomePage";


export const routes = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },

    ],
  },
];
