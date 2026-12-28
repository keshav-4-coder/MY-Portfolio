"""Runs the real terminal app inside a web page: Textual draws to xterm.js instead of a terminal."""
import asyncio
import hashlib

from textual import events
from textual._xterm_parser import XTermParser
from textual.driver import Driver
from textual.geometry import Size

import page  # Given by run.js: write(text) and size() for the terminal on the page


class Browser(Driver):
    def __init__(self, app, *, debug=False, mouse=True, size=None):
        super().__init__(app, debug=debug, mouse=mouse, size=size)
        self.parser = XTermParser()
        page.type = self.type
        page.resize = self.resize

    def write(self, data):
        page.write(data)

    def type(self, data):
        for event in self.parser.feed(data):
            self.process_message(event)
        for event in self.parser.tick():
            self.process_message(event)

    def resize(self, *_):
        size = Size(*page.size())
        self._app.post_message(events.Resize(size, size))

    def start_application_mode(self):
        # Another screen, mouse reports, no blinking cursor, whole pastes
        self.write('\x1b[?1049h\x1b[?1000h\x1b[?1003h\x1b[?1006h\x1b[?25l\x1b[?2004h')
        self._loop = asyncio.get_running_loop()
        self.resize()

    def disable_input(self):
        pass

    def stop_application_mode(self):
        self.write('\x1b[?1000l\x1b[?1003l\x1b[?1006l\x1b[?2004l\x1b[?25h\x1b[?1049l')


async def main():
    from hospital import records as storage
    from hospital.app import Desk, Hospital

    # Browsers have no scrypt. Nothing here outlives the page, so a plain hash is enough for the demo.
    storage._hash = lambda password, salt: hashlib.sha256(salt + password.encode()).digest()
    records = storage.Records()  # Kept in memory, so every visitor starts fresh
    records.add_staff('visitor', 'just-looking')
    storage.add_example(records)

    class Demo(Hospital):
        def get_driver_class(self):
            return Browser

        def on_mount(self, event):
            event.prevent_default()  # No sign-in: these patients are made up
            self.push_screen(Desk())

    await Demo(records).run_async()
