import { Outlet } from "react-router";
import Background from "./components/background";
import Header from "./components/header";
import TextBox from "./components/textbox";
import Button from "./components/button";

export default function Dashboard() {
  return (
    <>
      <Background />
      <Header />
      <main className="p-4">
        <div className="text-2xl mb-4 text-center mt-4">
          <h1 className="luckiest-guy-regular text-6xl text-orange-600 ">
            CRAFT YOUR NARRATIVE WITH AI
          </h1>
          <p className="mt-4 text-gray-700 italic macondo-regular ">
            Let your imagination run wild, provide a prompt and watch your story
            come to life.
          </p>
        </div>

        <div className="mt-8 w-full flex justify-center">
          <TextBox />
        </div>

        <div className="text-center italic luckiest-guy-regular mt-4">
          <Button
            children={
              <div className="tracking-widest text-xl">Generate Story</div>
            }
            className="mt-8 mx-auto block "
          />
        </div>
      </main>
      <Outlet />
    </>
  );
}
