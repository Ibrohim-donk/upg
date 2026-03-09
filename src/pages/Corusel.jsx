import { Carousel } from "@material-tailwind/react";
 
export function CarouselDefault() {
  return (
    <Carousel className="rounded-xl w-5/6 mx-auto">
      <img
        src="https://files.ox-sys.com/cache/original/image/df/b9/99/dfb9991e6cbcb46c586cb2e49e8d835039b928f110b9bdbd409fb331d92271ec.png"
        alt="image 1"
        className="h-full w-full object-cover"
      />
      <img
        src="https://files.ox-sys.com/cache/original/image/29/52/1b/29521bb371234180d363d3cfa6b700cdc0a378e42f26d4fb8cede67b03a179e6.png"
        alt="image 2"
        className="h-full w-full object-cover"
      />
      <img
        src="https://files.ox-sys.com/cache/original/image/c4/15/ea/c415ea29c0a4e26605bab4927265b47424aa399d2bfefa55e7f95771bd60bde1.png"
        alt="image 3"
        className="h-full w-full object-cover"
      />
      <img
        src="https://files.ox-sys.com/cache/original/image/49/88/cb/4988cbe167770c59cf236fd1da634dabc3524e33aaffde031bb87e496b154e08.png"
        alt="image 4"
        className="h-full w-full object-cover"
      />
      <img
        src="https://files.ox-sys.com/cache/original/image/88/e1/39/88e1395552993a636e53e8fb324870caee94ca9600a9f829db91167074162697.png"
        alt="image 5"
        className="h-full w-full object-cover"
      />
      <img
        src="https://files.ox-sys.com/cache/original/image/ea/22/c1/ea22c1dca8df23e6e8dbe272e6170bb36a1d8db4e400dceb435ab918f72e935f.png"
        alt="image 6"
        className="h-full w-full object-cover"
      />
      <img
        src="https://files.ox-sys.com/cache/original/image/cd/a0/a9/cda0a94fb0a342a591220bd02b4a70c8be96b984a815905d5a23a4cc605c4c32.png"
        alt="image 7"
        className="h-full w-full object-cover"
      />
    </Carousel>
  );
}