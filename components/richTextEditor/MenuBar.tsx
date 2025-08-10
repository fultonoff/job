// 'use client';
import { Editor } from "@tiptap/react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { Toggle } from "../ui/toggle";
import { AlignCenter, AlignLeft, AlignRightIcon, Bold, Heading1, Heading2, Heading3, Italic, ListIcon, ListOrderedIcon, Redo, Strikethrough, Undo } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { set } from "zod";
import { Button } from "../ui/button";

interface iAppProps {
  editor: Editor | null;
}

const MenuBar = ({ editor }: iAppProps) => {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [strike, setStrike] = useState(false);
  const [headingOne, setHeadingOne] = useState(false);
  const [headingTwo, setHeadingTwo] = useState(false);
  const [headingThree, setHeadingThree] = useState(false);
  const [bulletList, setBulletList] = useState(false);
  const [orderedList, setOrderedList] = useState(false);
  const [textAlignLeft, setTextAlignLeft] = useState(false);
  const [textAlignCenter, setTextAlignCenter] = useState(false);
  const [textAlignRight, setTextAlignRight] = useState(false);
  if (!editor) {
    return null;
  }

  return (
    <div className="flex border rounded-t-lg p-2 bg-card flex-wrap gap-1 items-center">
      <TooltipProvider>
        <div className="flex flex-wrap gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("bold")}
                onPressedChange={() => {
                  editor.chain().focus().toggleBold().run();
                  setBold(editor.isActive("bold")); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  bold && "bg-muted text-muted-foreground"
                )}
              >
                <Bold />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Bold</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("italic")}
                onPressedChange={() => {
                  editor.chain().focus().toggleItalic().run();
                  setItalic(editor.isActive("italic")); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  italic ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <Italic />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Italic</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("strike")}
                onPressedChange={() => {
                  editor.chain().focus().toggleStrike().run();
                  setStrike(editor.isActive("strike")); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  strike ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <Strikethrough />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Strike</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("heading", { level: 1 })}
                onPressedChange={() => {
                  editor.chain().focus().toggleHeading({ level: 1 }).run();
                  setHeadingOne(editor.isActive("heading", { level: 1 })); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  headingOne ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <Heading1 />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Heading 1</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("heading", { level: 2 })}
                onPressedChange={() => {
                  editor.chain().focus().toggleHeading({ level: 2 }).run();
                  setHeadingTwo(editor.isActive("heading", { level: 2 })); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  headingTwo ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <Heading2 />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Heading 2</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("heading", { level: 3 })}
                onPressedChange={() => {
                  editor.chain().focus().toggleHeading({ level: 3 }).run();
                  setHeadingThree(editor.isActive("heading", { level: 3 })); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  headingThree ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <Heading3 />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Heading 3</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("bulletList" )}
                onPressedChange={() => {
                  editor.chain().focus().toggleBulletList().run();
                  setBulletList(editor.isActive("bulletList")); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  bulletList ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <ListIcon />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Bullet List</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive("orderedList" )}
                onPressedChange={() => {
                  editor.chain().focus().toggleOrderedList().run();
                  setOrderedList(editor.isActive("orderedList")); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  orderedList ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <ListOrderedIcon />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Ordered List</TooltipContent>
          </Tooltip>

          <div className="w-px h-8 bg-border mx-2"></div>
          <div className="flex items-center gap-1 flex-wrap">
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive({ textAlign: "left" })}
                onPressedChange={() => {
                  editor.chain().focus().setTextAlign("left").run();
                  setTextAlignLeft(editor.isActive({ textAlign: "left" })); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  textAlignLeft ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <AlignLeft />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Align Left</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive({ textAlign: "center" })}
                onPressedChange={() => {
                  editor.chain().focus().setTextAlign("center").run();
                  setTextAlignCenter(editor.isActive({ textAlign: "center" })); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  textAlignCenter ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <AlignCenter />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Align Center</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Toggle
                size="sm"
                pressed={editor.isActive({ textAlign: "right" })}
                onPressedChange={() => {
                  editor.chain().focus().setTextAlign("right").run();
                  setTextAlignRight(editor.isActive({ textAlign: "right" })); // update state
                }}
                className={cn(
                  "transition-colors", // base styles
                  textAlignRight ? "bg-muted text-muted-foreground" : ""
                )}
              >
                <AlignRightIcon />
              </Toggle>
            </TooltipTrigger>
            <TooltipContent>Align Center</TooltipContent>
          </Tooltip>

          </div>
        </div>
          <div className="w-px h-8 bg-border mx-2"></div>
          <div className="flex items-center gap-1 flex-wrap">

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="sm"
              variant={'ghost'}
              type="button"
              onClick={() => {
                  editor.chain().focus().undo().run();
                }}
                className={''}
                disabled={!editor.can().undo()}
                >
                <Undo />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Undo</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="sm"
              variant={'ghost'}
              type="button"
              onClick={() => {
                  editor.chain().focus().undo().run();
                }}
                disabled={!editor.can().redo()}
                className={''}
                >
                <Redo />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Redo</TooltipContent>
          </Tooltip>
                </div>

      </TooltipProvider>
    </div>
  );
};

export default MenuBar;
