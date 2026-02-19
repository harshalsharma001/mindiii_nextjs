import React, { JSX } from "react";

const stripMotionProps = (props: any) => {
  const {
    animate,
    initial,
    variants,
    transition,
    whileInView,
    whileHover,
    whileTap,
    exit,
    layout,
    layoutId,
    drag,
    dragConstraints,
    dragElastic,
    ...rest
  } = props;

  return rest;
};

const createMock =
  (Tag: keyof JSX.IntrinsicElements) =>
  ({ children, ...props }: any) =>
    React.createElement(Tag, stripMotionProps(props), children);

export const motion = {
  div: createMock("div"),
  form: createMock("form"),
  button: createMock("button"),
  img: createMock("img"),
  h1: createMock("h1"),
  h2: createMock("h2"),
  p: createMock("p"),
  span: createMock("span"),
};

export const useInView = () => true;

export const useScroll = () => ({
  scrollY: {
    onChange: jest.fn(),
    get: jest.fn(),
  },
});

export const useTransform = () => 0;

export default {
  motion,
  useInView,
  useScroll,
  useTransform,
};
